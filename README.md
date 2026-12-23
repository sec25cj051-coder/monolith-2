# CareTrail · Paati's Pillbox (Sprintathon Official Story H-II)

Full-stack, real-time elderly medication continuity & clinical safety platform built for **Sprintathon H-II: Paati's Pillbox** — zero external npm packages required!

## Quick Start (Double-Click)
1. Install Node.js 22.5+ / 24+ LTS (if not installed).
2. Double-click **`start_paatis_pillbox.bat`** (or run `node server/server.js`).
3. Open **`http://localhost:3000`**.

## Official H-II Demo Accounts (Made-Up Data Only)
| Role | Email | Password | Highlight |
|---|---|---|---|
| **Caregiver (Meena, Chennai)** | `meena@pillbox.in` | `Family@123` | Set up 5+ meds & times, live 30-min SSE alert, Cross-Verify, Weekly % |
| **Patient (Paati, Madurai)** | `paati@pillbox.in` | `Paati@123` | Single-tap Taken / Not Taken / Help, Visual Plan, EN/TA/HI Audio, Voice Check |
| **ASHA Worker (Rani, Ward 12)** | `rani@pillbox.in` | `Asha@123` | Priority home visits, BP/Sugar red rules, hospital referral tracker |
| **Doctor (Dr. Kavitha)** | `dr.kavitha@pillbox.in` | `Doctor@123` | Consent code `518294`, duplicate MRI guard, allergy block, Break-Glass ER |
| **Pharmacy (Sri Madurai)** | `pharmacy@pillbox.in` | `Pharma@123` | Consent code `642807`, DPDP medicines-only view (blocks MRI 403) |

## Optional Live Gemini OCR
Copy `.env.example` to `.env` and add `GEMINI_API_KEY=your_key_here` from Google AI Studio.
