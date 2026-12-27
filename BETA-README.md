# ClassCache student beta

## Run locally

Use Node.js 24. From the ClassCache folder:

    npm ci
    npm start

Open http://localhost:3000. The included classcache.db contains the existing course data. Keep a separate backup before importing or editing notes.

## New beta features

- The sidebar and semester selector use the semesters and subjects in the database.
- Subject pages now support any existing subject through subject.html?id=ID.
- The homepage footer links to a student feedback form.
- Feedback is stored in the server's classcache.db. Review reports from the project terminal with npm run feedback:list.

The progress dashboard follows the selected semester. Profiles, completed lessons and quiz scores remain local to each browser. This beta does not provide account synchronization.

## Student trial

Invite 5–10 students after confirming permission to share the course materials. Ask each student to find a lesson, read its examples, complete a quiz, mark a lesson complete and send feedback. Check reports after each session. Avoid collecting personal information in reports.

## Before wider release

- Arrange persistent hosting and database backups.
- Confirm permission to share course materials.
- Decide how individual accounts and cross-device progress will work.
- Agree on note ownership and an editorial review process.
- Test desktop and mobile layouts with students and resolve blocking issues.
- Decide who reviews feedback and how often.

This copy is intended for local beta preparation. A public deployment has not been performed.

## Check the beta copy

Run `npm test` for a local check of catalogue routes and feedback persistence using a temporary database copy.

## PostgreSQL preparation

The server uses PostgreSQL when DATABASE_URL is present and otherwise uses the
local SQLite database. The migration command copies the bundled SQLite catalogue
into an empty PostgreSQL database while retaining IDs.

With DATABASE_URL configured in the environment, run `npm run migrate:postgres`
once before starting the hosted app. The migration refuses a nonempty destination.
The original SQLite file remains unchanged. Run `npm start` to start the app.

PostgreSQL migration has not been tested against a live Neon database. Confirm
subject, lesson and revision counts after migration. The feedback:list command uses the selected database.
