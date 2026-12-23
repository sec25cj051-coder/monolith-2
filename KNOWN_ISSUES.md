# CareTrail — Known Issues

- Flutter SDK not installed in this sandbox: `flutter pub get`, `flutter analyze`, and Flutter widget tests cannot be executed here. Frontend Dart source is complete and syntactically reviewed; verify on a machine with Flutter.
- Docker not available in this sandbox: `docker-compose.yml` is provided but cannot be built/run here. Backend verified directly against local PostgreSQL.
- No mandatory paid APIs: OCR uses local Tesseract; translation has local + optional providers; voice uses device-native TTS.
