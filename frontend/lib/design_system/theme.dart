library caretrail_design_system;

import 'package:flutter/material.dart';

/// CareTrail premium design system.
/// Minimalist, human-centred, editorial typography, refined palette.
abstract class CTColor {
  // Backgrounds
  static const Color background = Color(0xFFFAFAF9);
  static const Color surface = Color(0xFFFFFFFF);
  static const Color surfaceVariant = Color(0xFFF5F5F4);

  // Brand
  static const Color primary = Color(0xFF0F6E63);   // deep teal
  static const Color primaryContainer = Color(0xFFD7F3EF);
  static const Color onPrimary = Color(0xFFFFFFFF);

  // Text
  static const Color onSurface = Color(0xFF1C1C1E);
  static const Color onSurfaceVariant = Color(0xFF57575E);
  static const Color outline = Color(0xFFE7E5E4);
  static const Color outlineVariant = Color(0xFFD6D4D1);

  // Semantic
  static const Color error = Color(0xFFB3261E);
  static const Color errorContainer = Color(0xFFFDECEA);
  static const Color success = Color(0xFF2E7D32);
  static const Color warning = Color(0xFFB45309);
  static const Color info = Color(0xFF155E75);

  static const Color scrim = Color(0x80000000);
}

abstract class CTTypography {
  static const TextStyle displayLarge = TextStyle(
    fontFamily: 'Inter',
    fontSize: 32,
    fontWeight: FontWeight.w700,
    height: 1.1,
    color: CTColor.onSurface,
    letterSpacing: -0.5,
  );
  static const TextStyle displayMedium = TextStyle(
    fontFamily: 'Inter',
    fontSize: 28,
    fontWeight: FontWeight.w700,
    height: 1.15,
    color: CTColor.onSurface,
    letterSpacing: -0.4,
  );
  static const TextStyle headlineMedium = TextStyle(
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: FontWeight.w600,
    height: 1.2,
    color: CTColor.onSurface,
  );
  static const TextStyle titleLarge = TextStyle(
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: FontWeight.w600,
    height: 1.25,
    color: CTColor.onSurface,
  );
  static const TextStyle titleMedium = TextStyle(
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: FontWeight.w600,
    height: 1.35,
    color: CTColor.onSurface,
  );
  static const TextStyle bodyLarge = TextStyle(
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: FontWeight.w400,
    height: 1.5,
    color: CTColor.onSurface,
  );
  static const TextStyle bodyMedium = TextStyle(
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: FontWeight.w400,
    height: 1.5,
    color: CTColor.onSurfaceVariant,
  );
  static const TextStyle labelLarge = TextStyle(
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: FontWeight.w600,
    height: 1.4,
    color: CTColor.onSurface,
  );
  static const TextStyle labelMedium = TextStyle(
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: FontWeight.w600,
    height: 1.4,
    color: CTColor.onSurfaceVariant,
  );
}

abstract class CTCorner {
  static const double sm = 8.0;
  static const double md = 12.0;
  static const double lg = 16.0;
  static const double xl = 24.0;
}

abstract class CTSpacing {
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
}

class CTTheme {
  static ThemeData light() {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      scaffoldBackgroundColor: CTColor.background,
      colorScheme: const ColorScheme.light(
        brightness: Brightness.light,
        primary: CTColor.primary,
        onPrimary: CTColor.onPrimary,
        primaryContainer: CTColor.primaryContainer,
        surface: CTColor.surface,
        onSurface: CTColor.onSurface,
        onSurfaceVariant: CTColor.onSurfaceVariant,
        outline: CTColor.outline,
        error: CTColor.error,
        errorContainer: CTColor.errorContainer,
      ),
      textTheme: const TextTheme(
        displayLarge: CTTypography.displayLarge,
        displayMedium: CTTypography.displayMedium,
        headlineMedium: CTTypography.headlineMedium,
        titleLarge: CTTypography.titleLarge,
        titleMedium: CTTypography.titleMedium,
        bodyLarge: CTTypography.bodyLarge,
        bodyMedium: CTTypography.bodyMedium,
        labelLarge: CTTypography.labelLarge,
        labelMedium: CTTypography.labelMedium,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: CTColor.primary,
          foregroundColor: CTColor.onPrimary,
          elevation: 0,
          minimumSize: const Size(double.infinity, 48),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(CTCorner.md),
          ),
          padding: const EdgeInsets.symmetric(vertical: 12),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: CTColor.primary,
          side: const BorderSide(color: CTColor.outline, width: 1),
          minimumSize: const Size(double.infinity, 48),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(CTCorner.md),
          ),
          padding: const EdgeInsets.symmetric(vertical: 12),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: CTColor.surface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(CTCorner.md),
          borderSide: const BorderSide(color: CTColor.outline),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(CTCorner.md),
          borderSide: const BorderSide(color: CTColor.outline),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(CTCorner.md),
          borderSide: const BorderSide(color: CTColor.primary, width: 1.5),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(CTCorner.md),
          borderSide: const BorderSide(color: CTColor.error),
        ),
      ),
      cardTheme: const CardTheme(
        color: CTColor.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(CTCorner.lg),
          side: BorderSide(color: CTColor.outline, width: 1),
        ),
        margin: EdgeInsets.zero,
      ),
      dividerTheme: const DividerThemeData(
        color: CTColor.outlineVariant,
        space: 1,
        thickness: 1,
      ),
    );
  }
}
