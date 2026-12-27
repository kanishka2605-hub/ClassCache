async function loadModules() {
    const moduleList = document.getElementById("moduleList");

    try {
        const pageMatch = location.pathname.match(/subject-(\d+)\.html$/);
        const queryId = new URLSearchParams(location.search).get("id");
        const subjectId = pageMatch ? Number(pageMatch[1]) : Number(queryId);
        if (!subjectId) throw new Error("Missing subject ID");

        if (!pageMatch) {
            const subjectResponse = await fetch(`/api/subjects/${subjectId}`);
            if (!subjectResponse.ok) throw new Error("Subject not found");
            const subject = await subjectResponse.json();
            document.getElementById("subjectTitle").textContent = subject.name;
            document.getElementById("subjectSubtitle").textContent =
                `Semester ${subject.semester_id} · Modules and lessons`;
            document.title = `${subject.name} | ClassCache`;
        }

        const response = await fetch(`/api/subjects/${subjectId}/modules`);

        if (!response.ok) {
            throw new Error("Could not load modules");
        }

        const modules = await response.json();

        moduleList.replaceChildren();

        for (const module of modules) {
            const details = document.createElement("details");
            details.className = "module-item";

            const summary = document.createElement("summary");

            const badge = document.createElement("span");
            badge.className = "module-badge";
            badge.textContent = String(module.module_number).padStart(2, "0");

            const title = document.createElement("span");
            title.textContent = module.title;

            summary.append(badge, title);
            details.append(summary);

            const revisionLink = document.createElement("a");

revisionLink.href = `revision.html?module=${module.id}`;
revisionLink.className = "revision-link";
revisionLink.textContent = "📚 Full Module Notes →";

details.append(revisionLink);

            const lessonList = document.createElement("div");
            lessonList.className = "lesson-list";

            details.append(lessonList);
            moduleList.append(details);

            details.addEventListener("toggle", async () => {
                if (!details.open || details.dataset.loaded) return;

                details.dataset.loaded = "loading";
                lessonList.textContent = "Loading lessons...";

                try {
                    const res = await fetch(
                        `/api/modules/${module.id}/lessons`
                    );

                    if (!res.ok) {
                        throw new Error("Could not load lessons");
                    }

                    const lessons = await res.json();
                    lessonList.replaceChildren();

                     const completed = JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
);

const completedCount = lessons.filter(
    lesson => completed.includes(lesson.id)
).length;

const percent = lessons.length
    ? Math.round(completedCount / lessons.length * 100)
    : 0;

const progressBox = document.createElement("div");
progressBox.className = "module-progress";

const status = document.createElement("p");
status.textContent =
    `${completedCount}/${lessons.length} lessons · ${percent}%`;

const progress = document.createElement("progress");
progress.max = 100;
progress.value = percent;

progressBox.append(status, progress);
lessonList.append(progressBox);

                    if (lessons.length === 0) {
                        lessonList.textContent = "Lessons coming soon.";
                    }

                    for (const lesson of lessons) {
    const row = document.createElement("a");

    row.className = "lesson-link";
    row.href = `lesson.html?id=${lesson.id}`;

    const mark = completed.includes(lesson.id) ? "✅" : "📖";

row.textContent =
    `${mark} ${lesson.lesson_number} — ${lesson.title} →`;

    lessonList.append(row);
}

                    details.dataset.loaded = "true";
                } catch (error) {
                    lessonList.textContent =
                        "Could not load lessons. Close and reopen to retry.";

                    delete details.dataset.loaded;
                }
            });
        }

        if (modules.length === 0) {
            moduleList.textContent = "No modules added yet.";
        }
    } catch (error) {
        moduleList.textContent = "Could not load modules.";
        console.error(error);
    }
}

loadModules();