# CareTrail — Task Checklist

## Phase 1 — Architecture & project structure
- [x] Monorepo layout (backend/ frontend/ scripts/ docs/)
- [x] Root package.json, README.md, docker-compose.yml, .env.example
- [x] PROJECT_STATUS.md, TASK_CHECKLIST.md, BUILD_LOG.md, KNOWN_ISSUES.md

## Phase 2 — PostgreSQL & backend
- [x] Prisma schema with all required models
- [x] Prisma migration (init) applied to PostgreSQL
- [x] Seed script (6 demo users, all roles)
- [x] Express + TypeScript server
- [x] Auth (register/login, JWT, bcrypt, role-based access)
- [x] DB connection + indexes/foreign keys/timestamps

## Phase 3 — Frontend & design system
- [x] Flutter pubspec.yaml
- [x] Material 3 design system (colors, typography, spacing, icons)
- [x] App shell + navigation + role-based bottom nav
- [x] Patient, Caregiver, Doctor, Pharmacist, ASHA, Admin dashboards

## Phase 4 — Multilingual localization
- [x] app_en.arb, app_ta.arb, app_hi.arb (350+ keys each)
- [x] Flutter localizations setup (runtime ARB loader)
- [x] Language persisted in PostgreSQL
- [x] Missing-translation-key automated check (0 missing)

## Phase 5 — OCR & translation
- [x] Tesseract OCR pipeline (eng, hin, tam, eng+tam, eng+hin)
- [x] File upload + validation + PDF→image via pdftoppm
- [x] Confidence reporting, script detection, manual correction
- [x] Translation service (ta<->en, hi<->en, ta<->hi) with local + LibreTranslate
- [x] Translation history + original preservation

## Phase 6 — Voice & medical modules
- [x] Device-native TTS (en/ta/hi) with availability check
- [x] Medicine schedules, intakes, confirmations
- [x] Allergy warnings, duplicate-test detection
- [x] Prescriptions, caregiver connections, consent, notifications, audit logs

## Phase 7 — Integration & testing
- [x] Backend API integration tests (Vitest)
- [x] OCR language models test (eng/hin/tam verified present)
- [x] Translation tests (pairs, Unicode ta/hi detection)
- [x] Auth tests (register/login/language/profile)
- [x] Patient-caregiver workflow modeled in DB

## Phase 8 — Debugging & ZIP
- [ ] Fix critical issues
- [ ] Generate CareTrail_Complete_Multilingual_Source.zip
- [ ] Verify ZIP integrity & extraction
