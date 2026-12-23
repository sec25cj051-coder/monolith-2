library caretrail_base;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../l10n/app_localizations.dart';
import '../services/auth_provider.dart';
import 'patient_dashboard.dart';
import 'caregiver_dashboard.dart';
import 'doctor_dashboard.dart';
import 'pharmacist_dashboard.dart';
import 'asha_dashboard.dart';
import 'admin_dashboard.dart';

class BaseScaffold extends StatefulWidget {
  const BaseScaffold({super.key});

  @override
  State<BaseScaffold> createState() => _BaseScaffoldState();
}

class _BaseScaffoldState extends State<BaseScaffold> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthProvider>();
    final role = auth.user?.role;
    final user = auth.user;

    final screens = [
      _dashboardFor(role),
      const Center(child: Text('Reports')),
      const Center(child: Text('Medicines')),
      const Center(child: Text('Notifications')),
      const Center(child: Text('Profile')),
    ];

    return Scaffold(
      body: screens[_index],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _index,
        onChanged: (i) => setState(() => _index = i),
        labelBehavior: NavigationDestinationLabelBehavior.onlyShowSelected,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.description_outlined), selectedIcon: Icon(Icons.description), label: 'Reports'),
          NavigationDestination(icon: Icon(Icons.medication_outlined), selectedIcon: Icon(Icons.medication), label: 'Medicines'),
          NavigationDestination(icon: Icon(Icons.notifications_outlined), selectedIcon: Icon(Icons.notifications), label: 'Notifications'),
          NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
      floatingActionButton: role == 'DOCTOR' || role == 'ASHA' || role == 'CAREGIVER'
          ? FloatingActionButton.extended(
              onPressed: () {},
              icon: const Icon(Icons.add, color: Colors.white),
              label: Text(role == 'DOCTOR' ? 'Prescription' : role == 'ASHA' ? 'Assistance' : 'Connect'),
              backgroundColor: CTColor.primary,
            )
          : null,
    );
  }

  Widget _dashboardFor(String? role) {
    switch (role) {
      case 'PATIENT': return const PatientDashboard();
      case 'CAREGIVER': return const CaregiverDashboard();
      case 'DOCTOR': return const DoctorDashboard();
      case 'PHARMACIST': return const PharmacistDashboard();
      case 'ASHA': return const AshaDashboard();
      case 'ADMIN': return const AdminDashboard();
      default: return const Center(child: Text('Loading…'));
    }
  }
}
