// Copy the existing SQLite catalogue into an empty PostgreSQL database.
const { DatabaseSync } = require("node:sqlite");
const { Pool } = require("pg");
const { createRuntimeDatabase } = require("./runtime-db");
const path = require("node:path");

async function migrate() {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
    const source = new DatabaseSync(path.join(__dirname, "classcache.db"), { readOnly: true });
    const runtime = createRuntimeDatabase();
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    let client;
    const tables = [
        ["semesters", ["id", "name"]],
        ["subjects", ["id", "semester_id", "name"]],
        ["modules", ["id", "subject_id", "title", "module_number"]],
        ["lessons", ["id", "module_id", "title", "lesson_number", "summary"]],
        ["module_notes", ["id", "module_id", "content"]],
        ["beta_feedback", ["id", "category", "page", "message", "created_at"]]
    ];
    try {
        await runtime.init();
        client = await pool.connect();
        await client.query("BEGIN");
        for (const [table] of tables) {
            const count = await client.query(`SELECT count(*) FROM ${table}`);
            if (Number(count.rows[0].count)) {
                throw new Error("Destination contains data. Migration stopped without replacing it.");
            }
        }
        for (const [table, columns] of tables) {
            const exists = source.prepare(
                "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?"
            ).get(table);
            if (!exists) continue;
            const rows = source.prepare(`SELECT ${columns.join(", ")} FROM ${table}`).all();
            const placeholders = columns.map((_, i) => "$" + (i + 1)).join(", ");
            for (const row of rows) {
                await client.query(
                    `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${placeholders})`,
                    columns.map(column => row[column])
                );
            }
            if (rows.length) {
                await client.query(
                    `SELECT setval(pg_get_serial_sequence('${table}', 'id'), (SELECT max(id) FROM ${table}), true)`
                );
            }
            console.log(`${table}: ${rows.length} rows`);
        }
        await client.query("COMMIT");
        console.log("Migration complete.");
    } catch (error) {
        if (client) await client.query("ROLLBACK");
        throw error;
    } finally {
        if (client) client.release();
        source.close();
        await pool.end();
        await runtime.close();
    }
}
migrate().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
