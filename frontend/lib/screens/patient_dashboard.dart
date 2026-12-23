library caretrail_patient_dashboard;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../l10n/app_localizations.dart';
import '../services/auth_provider.dart';

class PatientDashboard extends StatelessWidget {
  const PatientDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    final l = context.l10n;
    final auth = context.watch<AuthProvider>();
    final user = auth.user;

    return Scaffold(
      appBar: AppBar(title: Text('${l['patientDashboard']}'), centerTitle: true, elevation: 0, surfaceTintColor: Colors.transparent),
      body: ListView(
        padding: const EdgeInsets.all(CTSpacing.md),
        children: [
          Text('Welcome back, ${user?.fullName ?? 'Patient'}', style: CTTypography.headlineMedium),
          const SizedBox(height: 8),
          Text(l['medicalTimeline'], style: CTTypography.titleMedium),
          const SizedBox(height: 16),
          _card(context, l, 'Upload Report', Icons.upload_file, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'OCR Review', Icons.visibility, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Translation', Icons.translate, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Medicine Schedule', Icons.medication, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Voice Instructions', Icons.volume_up, () {}),
          const SizedBox(height: 12),
          _card(context, l, 'Caregiver Connections', Icons.people, () {}),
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
