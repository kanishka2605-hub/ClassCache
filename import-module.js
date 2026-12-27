const db = require("./database");
const fs = require("node:fs");

const input = JSON.parse(
    fs.readFileSync("module-input.json", "utf8")
);

const lessonFile = "lesson-data.json";
const revisionFile = "module-revisions.json";

const lessonData = JSON.parse(
    fs.readFileSync(lessonFile, "utf8")
);

const revisionData = JSON.parse(
    fs.readFileSync(revisionFile, "utf8")
);

function upsert(array, key, item) {
    const index = array.findIndex(
        entry => entry[key] === item[key]
    );

    if (index === -1) {
        array.push(item);
    } else {
        array[index] = item;
    }
}

try {
    if (!input.lessons?.length) {
        throw new Error(
            "Add lesson content to module-input.json first."
        );
    }

    const subject = db.prepare(
        "SELECT id FROM subjects WHERE id = ?"
    ).get(input.subjectId);

    if (!subject) {
        throw new Error("Subject not found.");
    }

    db.exec("BEGIN");

    try {
        let moduleRecord = db.prepare(`
            SELECT id FROM modules
            WHERE subject_id = ? AND module_number = ?
        `).get(input.subjectId, input.moduleNumber);

        if (!moduleRecord) {
            const result = db.prepare(`
                INSERT INTO modules
                (subject_id, module_number, title)
                VALUES (?, ?, ?)
            `).run(
                input.subjectId,
                input.moduleNumber,
                input.title
            );

            moduleRecord = {
                id: Number(result.lastInsertRowid)
            };
        }

        const findLesson = db.prepare(`
            SELECT id FROM lessons
            WHERE module_id = ? AND lesson_number = ?
        `);

        const insertLesson = db.prepare(`
            INSERT INTO lessons
            (module_id, lesson_number, title, summary)
            VALUES (?, ?, ?, ?)
        `);

        const updateLesson = db.prepare(`
            UPDATE lessons
            SET title = ?, summary = ?
            WHERE id = ?
        `);

        for (const lesson of input.lessons) {
            const existing = findLesson.get(
                moduleRecord.id,
                lesson.number
            );

            const summary = JSON.stringify(lesson.notes);
            let id;

            if (existing) {
                id = Number(existing.id);

                updateLesson.run(
                    lesson.title,
                    summary,
                    id
                );
            } else {
                const result = insertLesson.run(
                    moduleRecord.id,
                    lesson.number,
                    lesson.title,
                    summary
                );

                id = Number(result.lastInsertRowid);
            }

            upsert(lessonData, "lessonId", {
                lessonId: id,
                notes: lesson.notes
            });

            console.log(`${lesson.number} prepared.`);
        }

        const revision = {
            ...input.revision,
            moduleId: Number(moduleRecord.id),
            title: input.title
        };

        db.prepare(`
            INSERT INTO module_notes (module_id, content)
            VALUES (?, ?)
            ON CONFLICT(module_id)
            DO UPDATE SET content = excluded.content
        `).run(
            moduleRecord.id,
            JSON.stringify(revision)
        );

        upsert(revisionData, "moduleId", revision);

        db.exec("COMMIT");

    } catch (error) {
        db.exec("ROLLBACK");
        throw error;
    }

    fs.writeFileSync(
        lessonFile,
        JSON.stringify(lessonData, null, 2)
    );

    fs.writeFileSync(
        revisionFile,
        JSON.stringify(revisionData, null, 2)
    );

    console.log("Module and revision saved successfully!");

} catch (error) {
    console.error("Import failed:", error.message);
    process.exitCode = 1;

} finally {
    db.close();
}