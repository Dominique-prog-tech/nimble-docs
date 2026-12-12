// TIJDELIJK: het app-scherm voor de dakfilm (nimble-docs, film `dak`, scène 3). Wordt NIET gecommit in de app.
// App 2.11.0. Dezelfde opzet als zz_film_tijdelijk_test.dart (de rondleiding), met één scherm: de werkbon van de dakwerf met het gemelde
// meerwerk, in het Nederlands en het Frans, gevoed met test/fixtures/film_werkbon_dak_{nl,fr}.json (film_fixtures_dak.py).
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:adm_flutter_kit/adm_flutter_kit.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/misc.dart' show Override;
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:nimble/core/offline.dart' show leescacheProvider;
import 'package:nimble/features/werkbon/werkbon.dart';
import 'package:nimble/features/werkbon/werkbon_scherm.dart';
import 'package:nimble/shared/kit/thema.dart';

import 'fotos_test.dart' show NepFotoServer;
import 'wachtrij_hulp.dart';

const uit = String.fromEnvironment('UIT');
const telefoon = Size(402, 874);

Future<void> laad(String familie, List<String> paden) async {
  final l = FontLoader(familie);
  for (final p in paden) {
    l.addFont(Future.value(ByteData.sublistView(File(p).readAsBytesSync())));
  }
  await l.load();
}

void main() {
  setUpAll(() async {
    await initializeDateFormatting();
    const k = '/Users/dominique/.pub-cache/git/adm-flutter-kit-f966afb75f5f081703b07171abe2d53de77ab3b5/assets/lettertype';
    await laad('packages/adm_flutter_kit/Inter', [
      for (final g in ['Regular', 'Medium', 'SemiBold', 'Bold']) '$k/Inter-$g.ttf',
    ]);
    await laad('MaterialIcons', ['/opt/homebrew/share/flutter/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf']);
  });

  final sleutel = GlobalKey();

  Future<void> frames(WidgetTester tester, [int n = 12]) async {
    for (var i = 0; i < n; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  for (final (taal, kort, merk) in [(const Locale('nl', 'BE'), 'nl', 'Rot dakbeschot'), (const Locale('fr', 'BE'), 'fr', 'voligeage pourri')]) {
  testWidgets('werkbon meerwerk dak $kort', (tester) async {
    final json = jsonDecode(File('test/fixtures/film_werkbon_dak_$kort.json').readAsStringSync()) as Map<String, dynamic>;
    final dag = DateTime.parse(json['dag'] as String);
    debugDisableShadows = false;
    tester.view.devicePixelRatio = 2;
    tester.view.physicalSize = telefoon * 2;
    addTearDown(tester.view.reset);
    final w = await wachtrijVoorScherm(tester, NepFotoServer(const []));
    final List<Override> overrides = [...w.overrides, werkbonProvider.overrideWith((ref, van) async => Werkbon.fromJson(json))];
    await tester.pumpWidget(
      RepaintBoundary(
        key: sleutel,
        child: ProviderScope(
          overrides: [leescacheProvider.overrideWithValue(AdmGeheugenLeescache()), ...overrides],
          child: MaterialApp(
            debugShowCheckedModeBanner: false,
            theme: NimbleThema.licht(),
            locale: taal,
            supportedLocales: const [Locale('nl', 'BE'), Locale('fr', 'BE')],
            localizationsDelegates: GlobalMaterialLocalizations.delegates,
            home: WerkbonScherm(werkorderId: 'wo1', dag: dag),
          ),
        ),
      ),
    );
    await wachtTot(tester, () => find.byKey(const Key('werkbon.meerwerk')).evaluate().isNotEmpty);
    await frames(tester);
    final doel = find.byKey(const Key('werkbon.meerwerk'));
    await tester.scrollUntilVisible(doel, 120, scrollable: find.byType(Scrollable).first, maxScrolls: 80);
    await frames(tester, 3);
    final y = tester.getTopLeft(doel).dy;
    await tester.drag(find.byType(Scrollable).first, Offset(0, -(y - 200)));
    await frames(tester, 10);
    expect(find.textContaining(merk), findsWidgets);
    await tester.runAsync(() async {
      final grens = sleutel.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      final img = await grens.toImage(pixelRatio: 2);
      final png = await img.toByteData(format: ui.ImageByteFormat.png);
      File('$uit/film-app-meerwerk-dak${kort == 'nl' ? '' : '-fr'}.png').writeAsBytesSync(png!.buffer.asUint8List());
    });
    debugDisableShadows = true;
  });
  }
}
