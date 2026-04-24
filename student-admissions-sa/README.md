# South African University Admissions Helper (Starter)

This starter app helps applicants in South Africa:

1. Store their Grade 12 marks.
2. Calculate a simple APS-like score.
3. See which courses they may qualify for based on minimum requirements.

## Current scope

- South African institutions only.
- Rule-based course qualification (easy to explain and audit).
- Starter data included for demonstration (you can expand to full official prospectus data).

## How to run

```bash
node student-admissions-sa/eligibility.js
```

## How it works

- `applicant` holds subject percentages.
- `calculateAps` converts percentages to APS points.
- `courses` contains requirements (min APS + subject minima).
- `getQualifiedCourses` returns matching courses.

## Next steps for production

- Add full university/course database from official prospectuses.
- Add UI (web/mobile) and applicant profiles.
- Add document upload (ID, results, certificates).
- Add application status tracking per university.
- Add POPIA-compliant data protection and consent.
