const express = require("express");
const db = require("./database");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/status", (req, res) => {
    res.json({ message: "ClassCache backend is running!" });
});

app.get("/api/subjects", (req, res) => {
    const subjects = db.prepare(
        "SELECT * FROM subjects ORDER BY id"
    ).all();

    res.json(subjects);
});

app.get("/api/subjects/:id/modules", (req, res) => {
    const modules = db.prepare(`
        SELECT * FROM modules
        WHERE subject_id = ?
        ORDER BY module_number
    `).all(req.params.id);

    res.json(modules);
});

app.get("/api/modules/:id/lessons", (req, res) => {
    const lessons = db.prepare(`
        SELECT * FROM lessons
        WHERE module_id = ?
        ORDER BY id
    `).all(req.params.id);

    res.json(lessons);
});

app.get("/api/lessons/:id", (req, res) => {
    const lesson = db.prepare(`
        SELECT * FROM lessons WHERE id = ?
    `).get(req.params.id);

    if (!lesson) {
        return res.status(404).json({
            message: "Lesson not found"
        });
    }

    res.json({
        ...lesson,
        summary: lesson.summary
            ? JSON.parse(lesson.summary)
            : null
    });
});

app.get("/api/modules/:id/revision", (req, res) => {
    const module = db.prepare(`
        SELECT * FROM modules WHERE id = ?
    `).get(req.params.id);

    if (!module) {
        return res.status(404).json({
            message: "Module not found"
        });
    }

    const lessons = db.prepare(`
        SELECT id, lesson_number, title, summary
        FROM lessons
        WHERE module_id = ?
        ORDER BY id
    `).all(req.params.id);

    const revision = db.prepare(`
        SELECT content FROM module_notes
        WHERE module_id = ?
    `).get(req.params.id);

    res.json({
        module,
        revision: revision ? JSON.parse(revision.content) : null,
        lessons: lessons.map(lesson => ({
            ...lesson,
            summary: lesson.summary
                ? JSON.parse(lesson.summary)
                : null
        }))
    });
});

app.get("/api/semesters/:id/lessons", (req, res) => {
    const lessons = db.prepare(`
        SELECT
            lessons.id,
            subjects.id AS subject_id,
            subjects.name AS subject_name
        FROM lessons
        JOIN modules ON lessons.module_id = modules.id
        JOIN subjects ON modules.subject_id = subjects.id
        WHERE subjects.semester_id = ?
    `).all(req.params.id);

    res.json(lessons);
});

// Semester catalogue and student beta feedback
app.get("/api/semesters", (req, res) => {
    res.json(db.prepare("SELECT * FROM semesters ORDER BY id").all());
});

app.get("/api/subjects/:id", (req, res) => {
    const subject = db.prepare("SELECT * FROM subjects WHERE id = ?").get(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json(subject);
});

db.exec(`
    CREATE TABLE IF NOT EXISTS beta_feedback (
        id INTEGER PRIMARY KEY,
        category TEXT NOT NULL,
        page TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
`);

app.post("/api/beta-feedback", (req, res) => {
    const { category, page, message } = req.body || {};
    const categories = ["Broken page", "Confusing notes", "Quiz issue", "Suggestion", "Other"];
    if (!categories.includes(category) || typeof page !== "string" ||
        typeof message !== "string" || !page.trim() || !message.trim() ||
        page.length > 160 || message.length > 2000) {
        return res.status(400).json({ message: "Please complete all fields within the limits." });
    }
    const result = db.prepare(
        "INSERT INTO beta_feedback (category, page, message) VALUES (?, ?, ?)"
    ).run(category, page.trim(), message.trim());
    res.status(201).json({ id: Number(result.lastInsertRowid) });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`ClassCache running at http://localhost:${PORT}`);
    });
}

module.exports = app;