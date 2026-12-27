const db = require("./database");
const lesson11 = require("./lesson-data");

const result = db.prepare(`
    UPDATE lessons
    SET summary = ?
    WHERE id = ?
`).run(JSON.stringify(lesson11), 1);

if (result.changes === 0) {
    console.log("Lesson 1.1 was not found. Run seed.js first.");
} else {
    console.log("Lesson 1.1 notes saved!");
}