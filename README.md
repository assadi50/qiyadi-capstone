# Qiyadi Leadership Program · Capstone scoring

Judge scoring and results dashboard for the Qiyadi capstone presentations (Ministry of Health and Prevention, delivered by Knowledge Group).

- `index.html` judges scan a QR code, enter their name, pick a team and score seven criteria from 0 to 4.
- `results.html` organizers see final results, a report per team, a judge-by-judge comparison and printable reports (admin code needed).
- `qr.html` makes the QR poster for judges.
- `setup.sql` database setup (Supabase). Scores are stored only through functions that check the event code; results need the admin code.
