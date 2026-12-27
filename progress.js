let dashboardRequest = 0;

async function loadDashboard() {
    const request = ++dashboardRequest;
    const semesterId = new URLSearchParams(location.search).get("semester") || "1";
    const status = document.getElementById("semesterStatus");
    const progress = document.getElementById("semesterProgress");
    const grid = document.getElementById("subjectProgressGrid");

    if (!status || !progress || !grid) return;

    async function getData(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Unable to load data");
        return response.json();
    }

    try {
        const [subjects, lessons] = await Promise.all([
            getData("/api/subjects"),
            getData(`/api/semesters/${encodeURIComponent(semesterId)}/lessons`)
        ]);

        if (request !== dashboardRequest) return;
        const heading = document.getElementById("semesterProgressTitle");
        const selected = document.getElementById("semesterSelect")?.selectedOptions[0];
        if (heading) heading.textContent = `${selected?.textContent || "Semester " + semesterId} Progress`;

        let stored = [];
        try {
            stored = JSON.parse(
                localStorage.getItem("completedLessons") || "[]"
            );
        } catch {
            stored = [];
        }

        const completed = new Set(
            Array.isArray(stored) ? stored.map(String) : []
        );

        function isComplete(lesson) {
            return completed.has(String(lesson.id));
        }

        function element(tag, className, text) {
            const node = document.createElement(tag);
            node.className = className;
            node.textContent = text;
            return node;
        }

        function makeProgress(value, label) {
            const bar = document.createElement("progress");
            bar.max = 100;
            bar.value = value;
            bar.setAttribute("aria-label", label);
            return bar;
        }

        const count = lessons.filter(isComplete).length;
        const percent = lessons.length
            ? Math.round(count / lessons.length * 100)
            : 0;

        status.textContent =
            `${count} of ${lessons.length} lessons completed · ${percent}%`;

        progress.max = 100;
        progress.value = percent;

        grid.replaceChildren();

        // Continue Learning
        let continueBox = document.getElementById("continueLearning");

        if (!continueBox) {
            continueBox = element("div", "continue-learning", "");
            continueBox.id = "continueLearning";
            grid.before(continueBox);
        }

        continueBox.replaceChildren();

        const nextLesson = lessons.find(lesson => !isComplete(lesson));

        if (nextLesson) {
            const link = element(
                "a",
                "continue-button",
                `Continue Learning → ${nextLesson.subject_name}`
            );

            link.href = `lesson.html?id=${nextLesson.id}`;
            continueBox.append(link);
        } else if (lessons.length) {
            continueBox.append(
                element("p", "", "🎉 Semester completed!")
            );
        }

        // Subject cards
        const semesterSubjects = subjects.filter(
            subject => String(subject.semester_id) === String(semesterId)
        );

        for (const subject of semesterSubjects) {
            const subjectLessons = lessons.filter(
                lesson => String(lesson.subject_id) === String(subject.id)
            );

            const done = subjectLessons.filter(isComplete).length;

            const percentage = subjectLessons.length
                ? Math.round(done / subjectLessons.length * 100)
                : 0;

            const card = element("div", "subject-progress-card", "");

            card.append(
                element("h3", "", subject.name),
                element(
                    "p",
                    "",
                    `${done}/${subjectLessons.length} lessons · ${percentage}%`
                ),
                makeProgress(percentage, `${subject.name} progress`)
            );

            const details = document.createElement("details");
            details.className = "module-progress-details";

            const summary = element(
                "summary", "", "View Module Progress"
            );

            const moduleList = element("div", "", "");
            details.append(summary, moduleList);

            let loaded = false;

            details.addEventListener("toggle", async () => {
                if (!details.open || loaded) return;

                loaded = true;
                moduleList.textContent = "Loading modules...";

                try {
                    const modules = await getData(
                        `/api/subjects/${subject.id}/modules`
                    );

                    moduleList.replaceChildren();

                    for (const module of modules) {
                        const moduleLessons = await getData(
                            `/api/modules/${module.id}/lessons`
                        );

                        const moduleDone = moduleLessons.filter(isComplete).length;

                        const modulePercent = moduleLessons.length
                            ? Math.round(
                                moduleDone / moduleLessons.length * 100
                            )
                            : 0;

                        const row = element(
                            "div", "module-progress-row", ""
                        );

                        const revisionLink = element(
                            "a", "", "Full Module Notes →"
                        );

                        revisionLink.href =
                            `revision.html?module=${module.id}`;

                        row.append(
                            element(
                                "h4",
                                "",
                                `${module.module_number}. ${module.title}`
                            ),
                            element(
                                "p",
                                "",
                                `${moduleDone}/${moduleLessons.length} · ${modulePercent}%`
                            ),
                            makeProgress(modulePercent, module.title),
                            revisionLink
                        );

                        moduleList.append(row);

                        try {
    const saved = JSON.parse(
        localStorage.getItem(`moduleQuizScore:${module.id}`) || "null"
    );

    if (saved) {
        row.append(
            element(
                "p",
                "",
                `Last quiz: ${saved.score}/${saved.total} · ${saved.percent}%`
            )
        );
    }
} catch {
    // Skip an unreadable saved score.
}
                    }
                } catch (error) {
                    loaded = false;
                    moduleList.textContent =
                        "Could not load modules. Close and reopen to retry.";
                    console.error(error);
                }
            });

            const openSubject = element(
                "a", "", "Open Subject →"
            );

            openSubject.href = `subject.html?id=${subject.id}`;

            card.append(details, openSubject);
            grid.append(card);
        }
    } catch (error) {
        if (request !== dashboardRequest) return;
        status.textContent = "Could not load progress.";
        console.error(error);
    }
}

document.addEventListener("semesterChanged", loadDashboard);
loadDashboard();

window.addEventListener("pageshow", event => {
    if (event.persisted) loadDashboard();
});