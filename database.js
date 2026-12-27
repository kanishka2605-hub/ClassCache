const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("classcache.db");

db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS semesters (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subjects (
        id INTEGER PRIMARY KEY,
        semester_id INTEGER NOT NULL REFERENCES semesters(id),
        name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS modules (
        id INTEGER PRIMARY KEY,
        subject_id INTEGER NOT NULL REFERENCES subjects(id),
        title TEXT NOT NULL,
        module_number INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY,
        module_id INTEGER NOT NULL REFERENCES modules(id),
        title TEXT NOT NULL,
        lesson_number TEXT NOT NULL,
        summary TEXT
    );

    CREATE TABLE IF NOT EXISTS module_notes (
        id INTEGER PRIMARY KEY,
        module_id INTEGER NOT NULL UNIQUE REFERENCES modules(id),
        content TEXT
    );
`);

console.log("ClassCache database is ready!");

module.exports = db;