const express = require("express");
const { createRuntimeDatabase } = require("./runtime-db");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const db = createRuntimeDatabase();
const ready = db.init();

app.use(express.json());
app.use(express.static(__dirname));
app.use("/api", async (req, res, next) => {
    await ready;
    next();
});

app.get("/api/status", (req, res) => {
    res.json({ message: "ClassCache backend is running!" });
});
app.get("/api/subjects", async (req, res) => {
    res.json(await db.all("SELECT * FROM subjects ORDER BY id"));
});
app.get("/api/subjects/:id/modules", async (req, res) => {
    res.json(await db.all(
        "SELECT * FROM modules WHERE subject_id = ? ORDER BY module_number", [req.params.id]
    ));
});
app.get("/api/modules/:id/lessons", async (req, res) => {
    res.json(await db.all(
        "SELECT * FROM lessons WHERE module_id = ? ORDER BY id", [req.params.id]
    ));
});
app.get("/api/lessons/:id", async (req, res) => {
    const lesson = await db.get("SELECT * FROM lessons WHERE id = ?", [req.params.id]);
    if (!lesson) return res.status(404).json({ message: "Lesson not found" });
    res.json({ ...lesson, summary: lesson.summary ? JSON.parse(lesson.summary) : null });
});
app.get("/api/modules/:id/revision", async (req, res) => {
    const module = await db.get("SELECT * FROM modules WHERE id = ?", [req.params.id]);
    if (!module) return res.status(404).json({ message: "Module not found" });
    const lessons = await db.all(
        "SELECT id, lesson_number, title, summary FROM lessons WHERE module_id = ? ORDER BY id",
        [req.params.id]
    );
    const revision = await db.get("SELECT content FROM module_notes WHERE module_id = ?", [req.params.id]);
    res.json({
        module,
        revision: revision ? JSON.parse(revision.content) : null,
        lessons: lessons.map(lesson => ({
            ...lesson, summary: lesson.summary ? JSON.parse(lesson.summary) : null
        }))
    });
});
app.get("/api/semesters/:id/lessons", async (req, res) => {
    res.json(await db.all(`
        SELECT lessons.id, subjects.id AS subject_id, subjects.name AS subject_name
        FROM lessons JOIN modules ON lessons.module_id = modules.id
        JOIN subjects ON modules.subject_id = subjects.id
        WHERE subjects.semester_id = ? ORDER BY lessons.id
    `, [req.params.id]));
});
app.get("/api/semesters", async (req, res) => {
    res.json(await db.all("SELECT * FROM semesters ORDER BY id"));
});
app.get("/api/subjects/:id", async (req, res) => {
    const subject = await db.get("SELECT * FROM subjects WHERE id = ?", [req.params.id]);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json(subject);
});
app.post("/api/beta-feedback", async (req, res) => {
    const { category, page, message } = req.body || {};
    const categories = ["Broken page", "Confusing notes", "Quiz issue", "Suggestion", "Other"];
    if (!categories.includes(category) || typeof page !== "string" ||
        typeof message !== "string" || !page.trim() || !message.trim() ||
        page.length > 160 || message.length > 2000) {
        return res.status(400).json({ message: "Please complete all fields within the limits." });
    }
    const id = await db.insertFeedback([category, page.trim(), message.trim()]);
    res.status(201).json({ id });
});

if (require.main === module) {
    ready.then(() => app.listen(PORT, () => {
        console.log(`ClassCache running at http://localhost:${PORT}`);
    })).catch(error => {
        console.error("Database initialization failed:", error.message);
        process.exitCode = 1;
    });
}
module.exports = app;
module.exports.ready = ready;
module.exports.closeDatabase = () => db.close();
