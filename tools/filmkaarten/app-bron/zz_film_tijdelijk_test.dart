// TIJDELIJK: de app-schermen voor de rondleidingsfilm (nimble-docs, film `rondleiding`, scène 5). Wordt NIET gecommit.
// App 2.11.0. Gevoed met de echte demo-antwoorden uit test/fixtures, op vandaag gezet; FR vertaald met het woordenboek
// van demo-fr (film_fixtures.py in de scratchpad).
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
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
import 'package:nimble/features/vandaag/vandaag_model.dart';
import 'package:nimble/features/vandaag/vandaag_providers.dart';
import 'package:nimble/features/vandaag/vandaag_scherm.dart';
import 'package:nimble/features/werkbon/teken_scherm.dart';
import 'package:nimble/features/werkbon/werkbon.dart';
import 'package:nimble/features/werkbon/werkbon_scherm.dart';
import 'package:nimble/shared/kit/thema.dart';
import 'package:nimble/shared/kit/toestand.dart';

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

Map<String, dynamic> lees(String naam) =>
    jsonDecode(File('test/fixtures/$naam').readAsStringSync()) as Map<String, dynamic>;

void main() {
  setUpAll(() async {
    await initializeDateFormatting();
    const k = '/Users/dominique/.pub-cache/git/adm-flutter-kit-f966afb75f5f081703b07171abe2d53de77ab3b5/assets/lettertype';
    await laad('packages/adm_flutter_kit/Inter', [
      for (final g in ['Regular', 'Medium', 'SemiBold', 'Bold']) '$k/Inter-$g.ttf',
    ]);
    await laad('MaterialIcons', ['/opt/homebrew/share/flutter/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf']);
  });

  final nu = DateTime.now();
  final vandaag = DateTime(nu.year, nu.month, nu.day);
  final sleutel = GlobalKey();

  Future<void> zet(WidgetTester tester, Widget home, List<Override> overrides, Locale taal) async {
    tester.view.devicePixelRatio = 2;
    tester.view.physicalSize = telefoon * 2;
    addTearDown(tester.view.reset);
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
            home: home,
          ),
        ),
      ),
    );
  }

  // De klok tikt: pumpAndSettle zou blijven wachten. Vaste frames, met echte tijd ertussen voor de bestanden.
  Future<void> frames(WidgetTester tester, [int n = 12]) async {
    for (var i = 0; i < n; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> bewaar(WidgetTester tester, String naam) async {
    await frames(tester, 6);
    await tester.runAsync(() async {
      final grens = sleutel.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      final img = await grens.toImage(pixelRatio: 2);
      final png = await img.toByteData(format: ui.ImageByteFormat.png);
      File('$uit/$naam.png').writeAsBytesSync(png!.buffer.asUint8List());
    });
  }

  Future<void> scrolNaar(WidgetTester tester, Finder doel, {double boven = 140}) async {
    await tester.scrollUntilVisible(doel, 120, scrollable: find.byType(Scrollable).first, maxScrolls: 80);
    await frames(tester, 3);
    // Het doel bovenaan het scherm, niet net op de onderrand.
    final y = tester.getTopLeft(doel).dy;
    await tester.drag(find.byType(Scrollable).first, Offset(0, -(y - boven)));
    await frames(tester, 4);
  }

  for (final (taal, kort) in [(const Locale('nl', 'BE'), 'nl'), (const Locale('fr', 'BE'), 'fr')]) {
    final achter = kort == 'nl' ? '' : '-fr';
    final werkbonJson = {
      ...lees('film_werkbon_$kort.json'),
      'klok': {
        'soort': 'Werk',
        // ⚠️ De kaart rekent met DateTime.now(): vóór 16 u een start om 07:30, anders 2 u 14 min geleden. Maak dit beeld
        //    's ochtends opnieuw vóór de echte opname, dan staat er een gewoon beginuur.
        'sinds': (nu.hour < 16 ? DateTime(nu.year, nu.month, nu.day, 7, 30) : nu.subtract(const Duration(hours: 2, minutes: 14)))
            .toUtc()
            .toIso8601String(),
        'gestartDoor': kort == 'nl' ? 'Kris Van Damme' : 'Kevin Dubois',
        'leden': 4,
        'vergeten': false,
      },
    };

    testWidgets('vandaag $kort', (tester) async {
      debugDisableShadows = false;
      final antwoord = VandaagAntwoord.fromJson(lees('film_vandaag_$kort.json'));
      await zet(tester, const VandaagScherm(), [vandaagProvider.overrideWith((ref, dag) async => antwoord)], taal);
      await frames(tester);
      expect(find.text('WO-2026-002', findRichText: true).evaluate().isNotEmpty || find.textContaining('WO-2026-002').evaluate().isNotEmpty, isTrue);
      await bewaar(tester, 'film-app-vandaag$achter');
      debugDisableShadows = true;
    });

    Future<void> werkbon(WidgetTester tester, {bool meerwerk = true}) async {
      final json = meerwerk
          ? werkbonJson
          : {...werkbonJson, 'meerwerk': {'gemeld': false, 'status': 'Gemeld', 'beslist': false}};
      final w = await wachtrijVoorScherm(tester, NepFotoServer(const []));
      await zet(
        tester,
        WerkbonScherm(werkorderId: 'wo1', dag: vandaag),
        [...w.overrides, werkbonProvider.overrideWith((ref, van) async => Werkbon.fromJson(json))],
        taal,
      );
      await wachtTot(tester, () => find.byKey(const Key('werkbon.klok')).evaluate().isNotEmpty);
      await frames(tester);
    }

    testWidgets('werkbon klok $kort', (tester) async {
      debugDisableShadows = false;
      await werkbon(tester);
      expect(find.byKey(const Key('werkbon.klok')), findsOneWidget);
      await bewaar(tester, 'film-app-klok$achter');
      debugDisableShadows = true;
    });

    testWidgets('werkbon materiaal $kort', (tester) async {
      debugDisableShadows = false;
      await werkbon(tester, meerwerk: false); // het meerwerk wordt pas in het volgende beeld gemeld
      await scrolNaar(tester, find.textContaining(kort == 'nl' ? 'Meerlagenbuis' : 'Tube multicouche'), boven: 260);
      await bewaar(tester, 'film-app-materiaal$achter');
      debugDisableShadows = true;
    });

    testWidgets('werkbon meerwerk $kort', (tester) async {
      debugDisableShadows = false;
      await werkbon(tester);
      await scrolNaar(tester, find.byKey(const Key('werkbon.meerwerk')), boven: 200);
      expect(find.textContaining(kort == 'nl' ? 'Kernboring' : 'Carottage'), findsWidgets);
      await bewaar(tester, 'film-app-meerwerk$achter');
      debugDisableShadows = true;
    });

    Future<void> tekenen(WidgetTester tester) async {
      // Aan het einde van de dag: de klok is gestopt en de server zette de uren (zonder klok weigert het tekenen terecht).
      final uren = [7.5, 7.5, 7.0, 7.5];
      final gestopt = {
        ...werkbonJson,
        'klok': null,
        'uren': [
          for (final (i, u) in (werkbonJson['uren'] as List).indexed) {...(u as Map<String, dynamic>), 'uren': uren[i % 4]},
        ],
      };
      final server = NepFotoServer([(200, gestopt)]);
      final w = await wachtrijVoorScherm(tester, server);
      await zet(tester, TekenScherm(van: (werkorderId: 'wo1', dag: vandaag)), w.overrides, taal);
      await wachtTot(
        tester,
        () => find.byType(TekenScherm).evaluate().isNotEmpty && find.byType(LadenWeergave).evaluate().isEmpty,
      );
      await frames(tester);
    }

    testWidgets('overzicht voor de klant $kort', (tester) async {
      debugDisableShadows = false;
      await tekenen(tester);
      expect(find.byKey(const Key('teken.samenvatting')), findsOneWidget);
      await bewaar(tester, 'film-app-overzicht$achter');
      debugDisableShadows = true;
    });

    testWidgets('handtekening $kort', (tester) async {
      debugDisableShadows = false;
      await tekenen(tester);
      await tester.tap(find.byKey(const Key('teken.verder')));
      await frames(tester);
      // Een vloeiende handtekening: een sinuslijn met een lus, zoals bij de winkelbeelden (220 stappen).
      final vlak = find.byKey(const Key('teken.vlak'));
      final r = tester.getRect(vlak);
      final g = await tester.startGesture(Offset(r.left + r.width * .12, r.center.dy + 10));
      for (var i = 1; i <= 220; i++) {
        final t = i / 220;
        final x = r.left + r.width * (.12 + .76 * t);
        final y = r.center.dy + math.sin(t * math.pi * 5) * r.height * .22 * (1 - t * .5) - math.sin(t * math.pi) * 8;
        await g.moveTo(Offset(x, y));
      }
      await g.up();
      await frames(tester, 3);
      await tester.scrollUntilVisible(find.byKey(const Key('teken.naam')), 200, scrollable: find.byType(Scrollable).first);
      await tester.enterText(find.byKey(const Key('teken.naam')), kort == 'nl' ? 'Bart Vandersteen' : 'Benoît Lambert');
      FocusManager.instance.primaryFocus?.unfocus();
      await frames(tester, 4);
      // Terug naar boven: het vlak en de naam samen in beeld.
      await tester.drag(find.byType(Scrollable).first, const Offset(0, 400));
      await frames(tester, 4);
      await bewaar(tester, 'film-app-handtekening$achter');
      debugDisableShadows = true;
    });
  }
}
