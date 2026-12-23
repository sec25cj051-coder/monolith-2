library caretrail_api;

import 'dart:convert';
import 'package:http/http.dart' as http;

class CtApiException implements Exception {
  final int statusCode;
  final String message;
  final String? code;
  CtApiException(this.statusCode, this.message, [this.code]);

  @override
  String toString() => 'CtApiException($statusCode: $message${code != null ? ' [$code]' : ''})';
}

class CtClient {
  final http.Client _client;
  final String baseUrl;
  String? _token;

  CtClient({required this.baseUrl, http.Client? client})
      : _client = client ?? http.Client();

  void setToken(String? token) => _token = token;

  Map<String, String> _headers({bool json = true}) {
    final h = <String, String>{};
    if (json) h['Content-Type'] = 'application/json';
    if (_token != null) h['Authorization'] = 'Bearer $_token';
    return h;
  }

  Future<http.Response> get(String path, {Map<String, String>? query}) async {
    final uri = Uri.parse('$baseUrl$path').replace(queryParameters: query);
    return _client.get(uri, headers: _headers());
  }

  Future<http.Response> post(String path, {Object? body, Map<String, dynamic>? fields}) async {
    if (fields != null) {
      return _client.post(Uri.parse('$baseUrl$path'), headers: _headers(json: false), body: fields);
    }
    return _client.post(Uri.parse('$baseUrl$path'), headers: _headers(), body: jsonEncode(body));
  }

  Future<http.Response> put(String path, {Object? body}) async {
    return _client.put(Uri.parse('$baseUrl$path'), headers: _headers(), body: jsonEncode(body));
  }

  Future<http.Response> delete(String path) async {
    return _client.delete(Uri.parse('$baseUrl$path'), headers: _headers());
  }

  /// Parses JSON response, throwing [CtApiException] on non-2xx.
  Future<Map<String, dynamic>> jsonGet(String path, {Map<String, String>? query}) async {
    final res = await get(path, query: query);
    return _decode(res);
  }

  Future<Map<String, dynamic>> jsonPost(String path, {Object? body, Map<String, dynamic>? fields}) async {
    final res = await post(path, body: body, fields: fields);
    return _decode(res);
  }

  Future<Map<String, dynamic>> _decode(http.Response res) {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      if (res.body.isEmpty) return {};
      return jsonDecode(res.body) as Map<String, dynamic>;
    }
    String message = 'Request failed (${res.statusCode})';
    String? code;
    try {
      final json = jsonDecode(res.body) as Map<String, dynamic>;
      message = json['message'] ?? json['error'] ?? message;
      code = json['code'];
    } catch (_) {
      message = res.body.isNotEmpty ? res.body : message;
    }
    throw CtApiException(res.statusCode, message, code);
  }
}
