library caretrail_caregiver_dashboard;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../l10n/app_localizations.dart';
import '../services/auth_provider.dart';

class CaregiverDashboard extends StatelessWidget {
  const CaregiverDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    final l = context.l10n;
    return Scaffold(
      appBar: AppBar(title: Text(l['caregiverDashboard']), centerTitle: true, elevation: 0, surfaceTintColor: Colors.transparent),
      body: ListView(
        padding: const EdgeInsets.all(CTSpacing.md),
        children: [
          Text(l['connectedPatients'], style: CTTypography.headlineMedium),
          const SizedBox(height: 16),
          _card(context, l, 'Medicine Verification', Icons.verified, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Missed Medicine Alerts', Icons.warning, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Discrepancy Tracking', Icons.compare_arrows, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Patient Activity History', Icons.history, () {}),
          const SizedBox(height: 24),
          OutlinedButton.icon(
            onPressed: () => context.read<AuthProvider>().signOut(),
            icon: const Icon(Icons.logout, color: CTColor.error),
            label: Text(l['logout'], style: const TextStyle(color: CTColor.error)),
          ),
        ],
      ),
    );
  }

  Widget _card(BuildContext context, AppLocalizations l, String title, IconData icon, VoidCallback onTap) {
    return Card(
      child: ListTile(
        leading: Icon(icon, color: CTColor.primary),
        title: Text(title, style: CTTypography.bodyLarge),
        trailing: const Icon(Icons.chevron_right, color: CTColor.onSurfaceVariant),
        onTap: onTap,
      ),
    );
  }
}
