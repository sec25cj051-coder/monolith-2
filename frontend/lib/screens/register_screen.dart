library caretrail_register;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../l10n/app_localizations.dart';
import '../services/auth_provider.dart';

class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key});

  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  final _email = TextEditingController();
  final _password = TextEditingController();
  final _fullName = TextEditingController();
  String? _error;
  bool _loading = false;
  String _role = 'PATIENT';
  String _language = 'EN';

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    _fullName.dispose();
    super.dispose();
  }

  Future<void> _signUp() async {
    setState(() { _loading = true; _error = null; });
    try {
      await context.read<AuthProvider>().signUp(
        email: _email.text.trim(),
        password: _password.text,
        fullName: _fullName.text.trim(),
        role: _role,
        language: _language,
      );
      if (mounted) Navigator.pushReplacementNamed(context, '/dashboard');
    } catch (e) {
      setState(() => _error = e.toString());
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final l = context.l10n;
    return Scaffold(
      backgroundColor: CTColor.background,
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(CTSpacing.lg),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Icon(Icons.medical_services, size: 56, color: CTColor.primary),
              const SizedBox(height: 12),
              Text('CareTrail', style: CTTypography.displayMedium.copyWith(color: CTColor.onSurface)),
              const SizedBox(height: 40),
              Text(l['createAccount'], style: CTTypography.titleMedium),
              const SizedBox(height: 16),
              TextField(controller: _fullName, decoration: InputDecoration(labelText: l['fullName'])),
              const SizedBox(height: 16),
              TextField(controller: _email, decoration: InputDecoration(labelText: l['email']), keyboardType: TextInputType.emailAddress),
              const SizedBox(height: 16),
              TextField(controller: _password, decoration: InputDecoration(labelText: l['password']), obscureText: true),
              const SizedBox(height: 16),
              DropdownButtonFormField<String>(
                value: _role,
                decoration: InputDecoration(labelText: l['role']),
                items: const [
                  DropdownMenuItem(value: 'PATIENT', child: Text('Patient')),
                  DropdownMenuItem(value: 'CAREGIVER', child: Text('Caregiver')),
                  DropdownMenuItem(value: 'DOCTOR', child: Text('Doctor')),
                  DropdownMenuItem(value: 'PHARMACIST', child: Text('Pharmacist')),
                  DropdownMenuItem(value: 'ASHA', child: Text('ASHA Worker')),
                  DropdownMenuItem(value: 'ADMIN', child: Text('Administrator')),
                ],
                onChanged: (v) => setState(() => _role = v!),
              ),
              const SizedBox(height: 16),
              DropdownButtonFormField<String>(
                value: _language,
                decoration: InputDecoration(labelText: l['languagePreference']),
                items: const [
                  DropdownMenuItem(value: 'EN', child: Text('English')),
                  DropdownMenuItem(value: 'TA', child: Text('தமிழ்')),
                  DropdownMenuItem(value: 'HI', child: Text('हिंदी')),
                ],
                onChanged: (v) => setState(() => _language = v!),
              ),
              const SizedBox(height: 8),
              if (_error != null)
                Container(
                  padding: const EdgeInsets.all(CTSpacing.sm),
                  color: CTColor.errorContainer,
                  child: Text(_error!, style: TextStyle(color: CTColor.error, fontSize: 13)),
                ),
              const SizedBox(height: 24),
              ElevatedButton(onPressed: _loading ? null : _signUp, child: _loading ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(strokeWidth: 2)) : Text(l['createAccount'])),
              const SizedBox(height: 16),
              OutlinedButton(onPressed: () => Navigator.pop(context), child: Text(l['alreadyHaveAccount'])),
            ],
          ),
        ),
      ),
    );
  }
}
