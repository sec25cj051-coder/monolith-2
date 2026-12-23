library caretrail_app;

import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'l10n/app_localizations.dart';
import 'design_system/theme.dart';
import 'services/api_client.dart';
import 'services/auth_provider.dart';
import 'screens/login_screen.dart';
import 'screens/register_screen.dart';
import 'screens/splash_screen.dart';
import 'screens/base_scaffold.dart';

class CareTrailApp extends StatelessWidget {
  final CtClient apiClient = CtClient(baseUrl: String.fromEnvironment('CT_API_BASE', defaultValue: 'http://localhost:4000'));

  CareTrailApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider(apiClient)),
      ],
      child: Consumer<AuthProvider>(
        builder: (_, auth, __) {
          return MaterialApp(
            title: 'CareTrail',
            debugShowCheckedModeBanner: false,
            theme: CTTheme.light(),
            localizationsDelegates: const [
              AppLocalizations.delegate,
              GlobalMaterialLocalizations.delegate,
              GlobalWidgetsLocalizations.delegate,
              GlobalCupertinoLocalizations.delegate,
            ],
            supportedLocales: const [Locale('en'), Locale('ta'), Locale('hi')],
            locale: Locale(auth.user?.language ?? 'en'),
            home: const SplashScreen(),
            routes: {
              '/login': (_) => const LoginScreen(),
              '/register': (_) => const RegisterScreen(),
              '/dashboard': (_) => const BaseScaffold(),
            },
          );
        },
      ),
    );
  }
}
