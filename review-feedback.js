const db = require("./database");
const exists = db.prepare(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'beta_feedback'"
).get();
if (!exists) {
    console.log("No beta feedback yet. Start ClassCache first.");
} else {
    const rows = db.prepare(
        "SELECT id, category, page, message, created_at FROM beta_feedback ORDER BY id DESC"
    ).all();
    if (!rows.length) console.log("No beta feedback yet.");
    for (const row of rows) {
        console.log(`\n#${row.id} · ${row.created_at} · ${row.category}\nPage: ${row.page}\n${row.message}`);
    }
}
db.close();
