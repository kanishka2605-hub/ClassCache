// Run against a temporary copy of the database.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const project = __dirname;
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "classcache-check-"));
fs.copyFileSync(path.join(project, "classcache.db"), path.join(temporary, "classcache.db"));
process.chdir(temporary);
const app = require(path.join(project, "server.js"));

function call(method, routePath, params = {}, body = {}) {
    const route = app.router.stack.find(layer =>
        layer.route?.path === routePath && layer.route.methods[method]
    )?.route;
    assert.ok(route, `Missing route ${routePath}`);
    let status = 200;
    let result;
    const response = {
        status(value) { status = value; return this; },
        json(value) { result = value; return this; }
    };
    route.stack[0].handle({ params, body }, response);
    return { status, result };
}

try {
    const semesters = call("get", "/api/semesters").result;
    const subjects = call("get", "/api/subjects").result;
    assert.ok(Array.isArray(semesters));
    assert.ok(Array.isArray(subjects));
    if (subjects.length) {
        const subject = call("get", "/api/subjects/:id", { id: subjects[0].id });
        assert.equal(subject.result.name, subjects[0].name);
        const modules = call("get", "/api/subjects/:id/modules", { id: subjects[0].id });
        assert.ok(Array.isArray(modules.result));
    }
    const invalid = call("post", "/api/beta-feedback", {}, { category: "Suggestion" });
    assert.equal(invalid.status, 400);
    const saved = call("post", "/api/beta-feedback", {}, {
        category: "Suggestion", page: "Beta check", message: "Temporary test report"
    });
    assert.equal(saved.status, 201);
    const db = require(path.join(project, "database.js"));
    assert.equal(db.prepare("SELECT message FROM beta_feedback WHERE id = ?")
        .get(saved.result.id).message, "Temporary test report");
    db.close();
    console.log(`Passed: ${semesters.length} semesters, ${subjects.length} subjects, feedback saving.`);
} finally {
    process.chdir(project);
    fs.rmSync(temporary, { recursive: true, force: true });
}
