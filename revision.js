function createBlock(tag, className = "", text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function renderCombinedRevision(data) {
    const sheet = createBlock("section", "combined-revision");

    sheet.append(
        createBlock("h2", "", "🧠 Combined Exam Revision"),
        createBlock("p", "", data.coreIdea || "")
    );

    const grid = createBlock("div", "revision-grid");

    for (const concept of data.concepts || []) {
        const card = createBlock("div", "revision-tile");

        card.append(
            createBlock("h3", "", concept.title),
            createBlock("p", "", concept.meaning)
        );

        if (concept.example) {
            card.append(
                createBlock(
                    "p",
                    "revision-example",
                    `💡 ${concept.example}`
                )
            );
        }

        grid.append(card);
    }

    sheet.append(grid);

    if (data.goldenPoints?.length) {
        const golden = createBlock("div", "revision-box");
        golden.append(createBlock("h2", "", "⭐ Golden Points"));

        const list = document.createElement("ul");

        for (const point of data.goldenPoints) {
            list.append(createBlock("li", "", point));
        }

        golden.append(list);
        sheet.append(golden);
    }

    return sheet;
}

function renderDetailedNotes(lessons) {
    const container = createBlock("section", "revision-panel");

    for (const lesson of lessons) {
        if (!lesson.summary) continue;

        const notes = lesson.summary;
        const section = createBlock("section", "revision-lesson");

        section.append(
            createBlock(
                "p",
                "lesson-label",
                `Lesson ${lesson.lesson_number}`
            ),
            createBlock("h2", "", lesson.title),
            createBlock("p", "", notes.coreIdea || "")
        );

        for (const concept of notes.sections || []) {
            const card = createBlock("div", "revision-concept");

            card.append(createBlock("h3", "", concept.title));

            if (concept.explanation) {
                card.append(
                    createBlock("p", "", concept.explanation)
                );
            }

            for (const item of concept.cards || []) {
                const example = createBlock("div", "example-box");

                example.append(
                    createBlock("h4", "", item.title),
                    createBlock("p", "", item.explanation)
                );

                if (item.example) {
                    example.append(
                        createBlock(
                            "p",
                            "revision-example",
                            `💡 ${item.example}`
                        )
                    );
                }

                card.append(example);
            }

            if (concept.example) {
                card.append(
                    createBlock(
                        "p",
                        "revision-example",
                        `💡 ${concept.example}`
                    )
                );
            }

            section.append(card);
        }

        if (notes.takeaways?.length) {
            const box = createBlock("div", "revision-box");
            box.append(createBlock("h3", "", "Key Takeaways"));

            const list = document.createElement("ul");

            for (const takeaway of notes.takeaways) {
                list.append(createBlock("li", "", takeaway));
            }

            box.append(list);
            section.append(box);
        }

        container.append(section);
    }

    if (!container.children.length) {
        container.textContent = "Detailed notes are not available yet.";
    }

    return container;
}

function getModuleQuestions(lessons) {
    const questions = [];

    for (const lesson of lessons) {
        for (const question of lesson.summary?.questions || []) {
            if (
                !Array.isArray(question.options) ||
                question.options.length < 2 ||
                !Number.isInteger(question.correct) ||
                question.correct < 0 ||
                question.correct >= question.options.length
            ) {
                continue;
            }

            questions.push({
                ...question,
                lessonTitle: lesson.title
            });
        }
    }

    return questions;
}

function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function renderPracticeQuiz(lessons) {
    const panel = createBlock("section", "revision-panel");
    const available = getModuleQuestions(lessons);

    let questions = [];
    let current = 0;
    let score = 0;
    let answered = false;
    let answers = [];

    function startQuiz() {
        questions = shuffle(available).slice(0, 10);
        current = 0;
        score = 0;
        answered = false;
        answers = [];

        panel.replaceChildren();

        if (!questions.length) {
            panel.textContent =
                "Practice questions are not available for this module yet.";
            return;
        }

        panel.append(
            createBlock("h2", "", "📝 Module Practice Quiz"),
            createBlock(
                "p",
                "",
                `${questions.length} questions · Instant feedback`
            )
        );

        const startButton = createBlock(
            "button",
            "revision-tab active",
            "Start Quiz"
        );

        startButton.type = "button";
        startButton.addEventListener("click", () => {
            panel.replaceChildren();
            showQuestion();
        });

        panel.append(startButton);
    }

    function showQuestion() {
        answered = false;
        panel.replaceChildren();

        if (current >= questions.length) {
            showResults();
            return;
        }

        const question = questions[current];

        const progressLabel = createBlock(
            "p",
            "lesson-label",
            `Question ${current + 1} of ${questions.length}`
        );

        const progress = document.createElement("progress");
        progress.className = "quiz-progress";
        progress.max = questions.length;
        progress.value = current;

        const card = createBlock("div", "quiz-card");

        card.append(
            createBlock("p", "quiz-lesson-name", question.lessonTitle),
            createBlock("h3", "", question.question)
        );

        const options = createBlock("div", "quiz-options");
        const feedback = createBlock("div", "quiz-feedback");
        feedback.setAttribute("aria-live", "polite");

        const nextButton = createBlock(
            "button",
            "revision-tab active",
            current === questions.length - 1
                ? "View Results"
                : "Next Question →"
        );

        nextButton.type = "button";
        nextButton.hidden = true;

        question.options.forEach((option, index) => {
            const button = createBlock(
                "button",
                "quiz-option",
                `${String.fromCharCode(65 + index)}. ${option}`
            );

            button.type = "button";

            button.addEventListener("click", () => {
                if (answered) return;
                answered = true;

                const correct = index === question.correct;

                if (correct) score++;

                answers.push({
                    question,
                    selected: index,
                    correct
                });

                const buttons = options.querySelectorAll("button");

                buttons.forEach((optionButton, optionIndex) => {
                    optionButton.disabled = true;

                    if (optionIndex === question.correct) {
                        optionButton.classList.add("correct-answer");
                    } else if (optionIndex === index) {
                        optionButton.classList.add("wrong-answer");
                    }
                });

                feedback.append(
                    createBlock(
                        "strong",
                        "",
                        correct ? "✅ Correct!" : "❌ Incorrect"
                    ),
                    createBlock(
                        "p",
                        "",
                        `Correct answer: ${question.options[question.correct]}`
                    ),
                    createBlock(
                        "p",
                        "",
                        question.explanation || ""
                    )
                );

                progress.value = current + 1;
                nextButton.hidden = false;
            });

            options.append(button);
        });

        nextButton.addEventListener("click", () => {
            if (!answered) return;
            current++;
            showQuestion();
        });

        card.append(options, feedback, nextButton);
        panel.append(progressLabel, progress, card);
    }

    function showResults() {
        panel.replaceChildren();

        const percent = Math.round(
            (score / questions.length) * 100
        );

        const moduleId = new URLSearchParams(location.search).get("module");

localStorage.setItem(
    `moduleQuizScore:${moduleId}`,
    JSON.stringify({ score, total: questions.length, percent })
);

        const result = createBlock("div", "revision-box");

        result.append(
            createBlock("h2", "", "🏆 Quiz Results"),
            createBlock("h3", "", `${score}/${questions.length}`),
            createBlock("p", "", `Score: ${percent}%`),
            createBlock(
                "p",
                "",
                percent >= 60
                    ? "Practice target reached!"
                    : "Review the notes and try again."
            )
        );

        const progress = document.createElement("progress");
        progress.max = 100;
        progress.value = percent;
        progress.className = "quiz-progress";

        const retry = createBlock(
            "button",
            "revision-tab active",
            "🔄 Retry Quiz"
        );

        retry.type = "button";
        retry.addEventListener("click", () => {
            startQuiz();
        });

        result.append(progress, retry);
        panel.append(result);

        const review = createBlock("section", "quiz-review");
        review.append(createBlock("h2", "", "Answer Review"));

        answers.forEach((answer, index) => {
            const card = createBlock("div", "revision-concept");

            card.append(
                createBlock(
                    "h3",
                    "",
                    `${index + 1}. ${answer.question.question}`
                ),
                createBlock(
                    "p",
                    "",
                    answer.correct ? "✅ Correct" : "❌ Incorrect"
                ),
                createBlock(
                    "p",
                    "",
                    `Your answer: ${answer.question.options[answer.selected]}`
                ),
                createBlock(
                    "p",
                    "",
                    `Correct answer: ${answer.question.options[answer.question.correct]}`
                ),
                createBlock(
                    "p",
                    "revision-example",
                    answer.question.explanation || ""
                )
            );

            review.append(card);
        });

        panel.append(review);
    }

    startQuiz();
    return panel;
}

async function loadRevision() {
    const content = document.getElementById("revisionContent");
    const id = new URLSearchParams(location.search).get("module");

    try {
        if (!id) throw new Error("Missing module ID");

        const response = await fetch(
            `/api/modules/${encodeURIComponent(id)}/revision`
        );

        if (!response.ok) {
            throw new Error("Could not load module");
        }

        const data = await response.json();

        const backLink = document.getElementById("backToModules");

        if (data.module.subject_id) {
            backLink.href =
                `subject.html?id=${data.module.subject_id}`;
        }

        content.replaceChildren();

        const printButton = createBlock(
            "button",
            "print-button",
            "🖨 Print / Save as PDF"
        );

        printButton.type = "button";
        printButton.addEventListener("click", () => window.print());

        content.append(
            printButton,
            createBlock("p", "lesson-label", "📚 EXAM REVISION"),
            createBlock("h1", "", data.module.title)
        );

        const tabs = createBlock("div", "revision-tabs");

        const labels = [
            "⚡ Quick Revision",
            "📖 Detailed Notes",
            "📝 Practice Quiz"
        ];

        const buttons = [];
        const panels = [];

        const quickPanel = createBlock("section", "revision-panel");

        if (data.revision) {
            quickPanel.append(
                renderCombinedRevision(data.revision)
            );
        } else {
            quickPanel.textContent =
                "Quick revision is coming soon.";
        }

        const detailPanel = renderDetailedNotes(data.lessons || []);
        const quizPanel = renderPracticeQuiz(data.lessons || []);

        panels.push(quickPanel, detailPanel, quizPanel);

        function switchTab(selected) {
            buttons.forEach((button, index) => {
                button.classList.toggle(
                    "active",
                    index === selected
                );

                button.setAttribute(
                    "aria-pressed",
                    String(index === selected)
                );

                panels[index].hidden = index !== selected;
            });
        }

        labels.forEach((label, index) => {
            const button = createBlock(
                "button",
                "revision-tab",
                label
            );

            button.type = "button";

            button.addEventListener("click", () => {
                switchTab(index);
            });

            buttons.push(button);
            tabs.append(button);
        });

        content.append(tabs, ...panels);
        switchTab(0);

    } catch (error) {
        content.textContent = "Could not load revision notes.";
        console.error(error);
    }
}

loadRevision();