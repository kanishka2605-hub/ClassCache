const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const project = __dirname;
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "classcache-check-"));
fs.copyFileSync(path.join(project, "classcache.db"), path.join(temporary, "classcache.db"));
process.chdir(temporary);
// The local check always uses its temporary SQLite copy.
delete process.env.DATABASE_URL;

async function main() {
    const app = require(path.join(project, "server.js"));
    await app.ready;
    async function call(method, routePath, params = {}, body = {}) {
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
        await route.stack[0].handle({ params, body }, response);
        return { status, result };
    }
    try {
        const semesters = (await call("get", "/api/semesters")).result;
        const subjects = (await call("get", "/api/subjects")).result;
        assert.ok(Array.isArray(semesters) && Array.isArray(subjects));
        if (subjects.length) {
            const subject = await call("get", "/api/subjects/:id", { id: subjects[0].id });
            assert.equal(subject.result.name, subjects[0].name);
        }
        const feedback = await call("post", "/api/beta-feedback", {}, {
            category: "Suggestion", page: "Test", message: "Temporary test report"
        });
        assert.equal(feedback.status, 201);
        console.log(`Passed: ${semesters.length} semesters, ${subjects.length} subjects, feedback submission.`);
    } finally {
        await app.closeDatabase();
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => {
    process.chdir(project);
    fs.rmSync(temporary, { recursive: true, force: true });
});
