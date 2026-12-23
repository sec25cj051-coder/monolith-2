library caretrail_splash;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../services/auth_provider.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthProvider>();
    return Scaffold(
      backgroundColor: CTColor.primary,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.medical_services, size: 80, color: Colors.white),
            const SizedBox(height: 24),
            Text('CareTrail', style: CTTypography.displayLarge.copyWith(color: Colors.white)),
            const SizedBox(height: 8),
            Text('Multilingual healthcare continuity',
                style: CTTypography.bodyMedium.copyWith(color: CTColor.onSurfaceVariant)),
            const SizedBox(height: 40),
            if (auth.isAuthenticated) ...[
              const Text('Loading your dashboard…', style: CTTypography.bodyMedium),
            ] else ...[
              ElevatedButton(
                onPressed: () => Navigator.pushReplacementNamed(context, '/login'),
                child: const Text('Get started'),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
