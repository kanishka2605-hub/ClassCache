const { createRuntimeDatabase } = require("./runtime-db");
const db = createRuntimeDatabase();
async function main() {
    try {
        await db.init();
        const rows = await db.all(
            "SELECT id, category, page, message, created_at FROM beta_feedback ORDER BY id DESC"
        );
        if (!rows.length) console.log("No beta feedback yet.");
        for (const row of rows) {
            console.log(`\n#${row.id} · ${row.created_at} · ${row.category}\nPage: ${row.page}\n${row.message}`);
        }
    } finally { await db.close(); }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
