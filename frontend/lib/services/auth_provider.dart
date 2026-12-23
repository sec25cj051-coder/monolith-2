library caretrail_auth;

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/api_client.dart';

enum CtRole { patient, caregiver, doctor, pharmacist, asha, admin }

extension CtRoleX on CtRole {
  String get value => _map[this]!;
  static const _map = {
    CtRole.patient: 'PATIENT',
    CtRole.caregiver: 'CAREGIVER',
    CtRole.doctor: 'DOCTOR',
    CtRole.pharmacist: 'PHARMACIST',
    CtRole.asha: 'ASHA',
    CtRole.admin: 'ADMIN',
  };
  static CtRole fromString(String s) {
    return _reverse[s.toUpperCase()] ?? CtRole.patient;
  }
  static const _reverse = {
    'PATIENT': CtRole.patient,
    'CAREGIVER': CtRole.caregiver,
    'DOCTOR': CtRole.doctor,
    'PHARMACIST': CtRole.pharmacist,
    'ASHA': CtRole.asha,
    'ADMIN': CtRole.admin,
  };
}

class CtUser {
  final String id;
  final String email;
  final String fullName;
  final String phone;
  final CtRole role;
  final String language;
  final bool isActive;
  final bool emailVerified;

  CtUser({
    required this.id,
    required this.email,
    required this.fullName,
    required this.phone,
    required this.role,
    required this.language,
    required this.isActive,
    required this.emailVerified,
  });

  factory CtUser.fromJson(Map<String, dynamic> j) => CtUser(
        id: j['id'] as String,
        email: j['email'] as String,
        fullName: j['fullName'] as String? ?? '',
        phone: j['phone'] as String? ?? '',
        role: CtRole.fromString(j['role'] as String? ?? 'PATIENT'),
        language: j['language'] as String? ?? 'EN',
        isActive: j['isActive'] as bool? ?? true,
        emailVerified: j['emailVerified'] as bool? ?? false,
      );
}

class AuthProvider with ChangeNotifier {
  final CtClient client;
  CtUser? _user;
  String? _token;

  AuthProvider(this.client);

  CtUser? get user => _user;
  String? get token => _token;
  bool get isAuthenticated => _user != null && _token != null;

  Future<void> loadSession() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('ct_token');
    final userJson = prefs.getString('ct_user');
    if (_token != null && userJson != null) {
      _user = CtUser.fromJson(jsonDecode(userJson) as Map<String, dynamic>);
      client.setToken(_token);
    }
    notifyListeners();
  }

  Future<void> saveSession(CtUser user, String token) async {
    _user = user;
    _token = token;
    client.setToken(token);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('ct_token', token);
    await prefs.setString('ct_user', jsonEncode(user.toJson()));
    notifyListeners();
  }

  Map<String, dynamic> toJson() => {
        'id': _user!.id,
        'email': _user!.email,
        'fullName': _user!.fullName,
        'phone': _user!.phone,
        'role': _user!.role.value,
        'language': _user!.language,
        'isActive': _user!.isActive,
        'emailVerified': _user!.emailVerified,
      };

  Future<void> signUp({
    required String email,
    required String password,
    required String fullName,
    String? phone,
    CtRole role = CtRole.patient,
    String language = 'EN',
  }) async {
    final json = await client.jsonPost('/api/auth/register', body: {
      'email': email,
      'password': password,
      'fullName': fullName,
      'phone': phone,
      'role': role.value,
      'language': language,
    });
    _setFromAuthJson(json);
  }

  Future<void> signIn({required String email, required String password}) async {
    final json = await client.jsonPost('/api/auth/login', body: {
      'email': email,
      'password': password,
    });
    _setFromAuthJson(json);
    // capture cookie-based token from set-cookie not exposed via json; rely on body token
    if (_token == null) _token = json['token'] as String?;
    client.setToken(_token);
    await _persist();
  }

  Future<void> changeLanguage(String language) async {
    final json = await client.jsonPost('/api/auth/language', body: {'language': language});
    _user = CtUser.fromJson(json['user'] as Map<String, dynamic>);
    await _persist();
    notifyListeners();
  }

  Future<void> signOut() async {
    try {
      await client.jsonPost('/api/auth/logout');
    } catch (_) {}
    _user = null;
    _token = null;
    client.setToken(null);
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('ct_token');
    await prefs.remove('ct_user');
    notifyListeners();
  }

  void _setFromAuthJson(Map<String, dynamic> json) {
    _user = CtUser.fromJson(json['user'] as Map<String, dynamic>);
    _token = json['token'] as String?;
  }

  Future<void> _persist() async {
    if (_user == null || _token == null) return;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('ct_token', _token!);
    await prefs.setString('ct_user', jsonEncode(_user!.toJson()));
    notifyListeners();
  }
}
