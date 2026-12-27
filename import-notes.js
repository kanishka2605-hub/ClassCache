const db = require("./database");
const lessons = require("./lesson-data.json");

const update = db.prepare(`
    UPDATE lessons
    SET summary = ?
    WHERE id = ?
`);

for (const lesson of lessons) {
    const result = update.run(
        JSON.stringify(lesson.notes),
        lesson.lessonId
    );

    console.log(
        result.changes
            ? `Lesson ${lesson.lessonId} saved!`
            : `Lesson ${lesson.lessonId} not found.`
    );
}

const revisions = require("./module-revisions.json");

const saveRevision = db.prepare(`
    INSERT INTO module_notes (module_id, content)
    VALUES (?, ?)
    ON CONFLICT(module_id)
    DO UPDATE SET content = excluded.content
`);

for (const revision of revisions) {
    saveRevision.run(
        revision.moduleId,
        JSON.stringify(revision)
    );

    console.log(
        `Module ${revision.moduleId} revision saved!`
    );
}

db.close();