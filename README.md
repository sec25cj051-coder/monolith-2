# CareTrail — Premium Multilingual Healthcare Product

A complete, original, locally executable multilingual healthcare product supporting Tamil, English, and Hindi.

## Stack
- **Frontend:** Flutter / Dart / Material 3 / ARB localization
- **Backend:** Node.js / Express / TypeScript / REST API
- **Database:** PostgreSQL / Prisma ORM
- **OCR:** Tesseract (eng, hin, tam) — local, no paid API required
- **Translation:** Local dictionary + optional LibreTranslate / Gemini
- **Voice:** Device-native TTS (en, ta, hi) + optional ElevenLabs

## Prerequisites
- Node.js 22+
- Flutter SDK (frontend)
- PostgreSQL 17
- Tesseract OCR with eng, hin, tam language data
- Docker (optional, for containerized run)

## Quick Start (local, without Docker)

### 1. Database
```bash
# Start PostgreSQL, create user + DB
su - postgres -c "psql -c \"CREATE USER caretrail WITH PASSWORD 'caretrail_dev' SUPERUSER;\""
su - postgres -c "psql -c \"CREATE DATABASE caretrail OWNER caretrail;\""
```

### 2. Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts
npm run start   # http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
flutter pub get
flutter run   # requires Flutter SDK + device/emulator
```

## Demo Accounts (seeded)
| Role | Email | Password | Language |
|------|-------|----------|----------|
| Patient | patient@caretrail.in | Patient@123 | Tamil |
| Caregiver | caregiver@caretrail.in | Caregiver@123 | English |
| Doctor | doctor@caretrail.in | Doctor@123 | English |
| Pharmacist | pharmacist@caretrail.in | Pharmacist@123 | Hindi |
| ASHA Worker | asha@caretrail.in | Asha@123 | Tamil |
| Administrator | admin@caretrail.in | Admin@123 | English |

## Localization
- `frontend/lib/l10n/app_en.arb` — English
- `frontend/lib/l10n/app_ta.arb` — Tamil (தமிழ்)
- `frontend/lib/l10n/app_hi.arb` — Hindi (हिंदी)
- Missing-key checker: `node scripts/check_translations.js`

## OCR
- Tesseract with eng, hin, tam traineddata.
- Supports JPG, JPEG, PNG, PDF (first page rendered via pdftoppm).
- Languages: eng, tam, hin, eng+tam, eng+hin.
- Medical text remains unverified until reviewed by an authorised user.

## Translation
- ta↔en, en↔hi, ta↔hi.
- Local medical dictionary preserves medicine names, doses, units, dates.
- Optional LibreTranslate / Gemini; never claims false translation.

## Voice
- Device-native TTS for en-US, ta-IN, hi-IN.
- Availability check with fallback message.
- Optional ElevenLabs (not mandatory).

## Testing
- Backend: `cd backend && npm test` (Vitest)
- OCR, translation, auth, PostgreSQL persistence covered.

## ZIP
Run `scripts/package_zip.sh` to build `CareTrail_Complete_Multilingual_Source.zip`.
