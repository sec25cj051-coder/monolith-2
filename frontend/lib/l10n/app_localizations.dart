library caretrail_l10n;

import 'dart:async';
import 'dart:convert';
import 'dart:ui' as ui;
import 'package:flutter/services.dart' show rootBundle;

class AppLocalizations {
  final Locale locale;
  final Map<String, String> _messages = {};

  AppLocalizations(this.locale);

  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('ta'),
    Locale('hi'),
  ];

  static final AppLocalizationsDelegate delegate = AppLocalizationsDelegate();

  static AppLocalizations of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations)!;
  }

  Future<void> load() async {
    final path = 'lib/l10n/app_${locale.languageCode}.arb';
    final String jsonString = await rootBundle.loadString(path);
    final Map<String, dynamic> jsonMap = jsonDecode(jsonString) as Map<String, dynamic>;
    jsonMap.forEach((key, value) {
      if (key.startsWith('@')) return;
      _messages[key] = value.toString();
    });
    // Fallback to English for missing keys
    if (locale.languageCode != 'en') {
      try {
        final enJson = await rootBundle.loadString('lib/l10n/app_en.arb');
        final enMap = jsonDecode(enJson) as Map<String, dynamic>;
        enMap.forEach((key, value) {
          if (key.startsWith('@')) return;
          if (!_messages.containsKey(key)) _messages[key] = value.toString();
        });
      } catch (_) {}
    }
  }

  String operator [](String key) => _messages[key] ?? key;

  String t(String key, [List<Object>? args]) {
    var text = _messages[key] ?? key;
    if (args != null) {
      for (int i = 0; i < args.length; i++) {
        text = text.replaceAll('{$i}', args[i].toString());
      }
    }
    return text;
  }
}

class AppLocalizationsDelegate extends LocalizationsDelegate<AppLocalizations> {
  const AppLocalizationsDelegate();

  @override
  bool isSupported(Locale locale) => supportedLocales.contains(locale);

  @override
  Future<AppLocalizations> load(Locale locale) async {
    final localizations = AppLocalizations(locale);
    await localizations.load();
    return localizations;
  }

  @override
  bool shouldReload(AppLocalizationsDelegate old) => false;
}

extension CtLoc on BuildContext {
  AppLocalizations get l10n => AppLocalizations.of(this);
}
