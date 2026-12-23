library caretrail_login;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../design_system/theme.dart';
import '../l10n/app_localizations.dart';
import '../services/auth_provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _email = TextEditingController();
  final _password = TextEditingController();
  String? _error;
  bool _loading = false;

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    super.dispose();
  }

  Future<void> _signIn() async {
    setState(() { _loading = true; _error = null; });
    try {
      await context.read<AuthProvider>().signIn(email: _email.text.trim(), password: _password.text);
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
              const SizedBox(height: 4),
              Text(l['tagline'], style: CTTypography.bodyMedium.copyWith(color: CTColor.onSurfaceVariant)),
              const SizedBox(height: 40),
              Text(l['signIn'], style: CTTypography.titleMedium),
              const SizedBox(height: 16),
              TextField(
                controller: _email,
                decoration: InputDecoration(labelText: l['email'], hintText: 'name@example.com'),
                keyboardType: TextInputType.emailAddress,
              ),
              const SizedBox(height: 16),
              TextField(
                controller: _password,
                decoration: InputDecoration(labelText: l['password']),
                obscureText: true,
              ),
              const SizedBox(height: 8),
              if (_error != null)
                Container(
                  padding: const EdgeInsets.all(CTSpacing.sm),
                  color: CTColor.errorContainer,
                  child: Text(_error!, style: TextStyle(color: CTColor.error, fontSize: 13)),
                ),
              const SizedBox(height: 24),
              ElevatedButton(onPressed: _loading ? null : _signIn, child: _loading ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(strokeWidth: 2)) : Text(l['signIn'])),
              const SizedBox(height: 16),
              OutlinedButton(onPressed: () => Navigator.pushNamed(context, '/register'), child: Text(l['dontHaveAccount'])),
            ],
          ),
        ),
      ),
    );
  }
}
