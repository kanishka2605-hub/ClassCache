function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

async function addLessonNavigation(lesson, content) {
    try {
        const response = await fetch(
            `/api/modules/${lesson.module_id}/lessons`
        );

        if (!response.ok) return;

        const lessons = await response.json();

        const index = lessons.findIndex(
            item => item.id === lesson.id
        );

        if (index === -1) return;

        const nav = document.createElement("nav");
        nav.className = "lesson-navigation";
        nav.setAttribute("aria-label", "Lesson navigation");

        if (index > 0) {
            const previous = document.createElement("a");
            previous.href = `lesson.html?id=${lessons[index - 1].id}`;
            previous.textContent = "← Previous Lesson";
            nav.append(previous);
        }

        if (index < lessons.length - 1) {
            const next = document.createElement("a");
            next.href = `lesson.html?id=${lessons[index + 1].id}`;
            next.textContent = "Next Lesson →";
            nav.append(next);
        }

        content.append(nav);

    } catch (error) {
        console.error("Could not load lesson navigation", error);
    }
}

async function loadLesson() {
    const content = document.getElementById("lessonContent");
    const id = new URLSearchParams(location.search).get("id");

    try {
        if (!id) throw new Error("Missing lesson ID");

        const response = await fetch(`/api/lessons/${id}`);

        if (!response.ok) throw new Error("Lesson not found");

        const lesson = await response.json();
        content.replaceChildren();

        content.append(
            makeElement("p", "lesson-label", `Lesson ${lesson.lesson_number}`),
            makeElement("h1", "", lesson.title)
        );

        const notes = lesson.summary;

        if (!notes) {
            content.append(
                makeElement("p", "", "Notes coming soon.")
            );
            return;
        }

        const intro = makeElement("div", "core-card", "");
        intro.append(
            makeElement("h2", "", "🧠 Core Idea"),
            makeElement("p", "", notes.coreIdea)
        );
        content.append(intro);

        for (const section of notes.sections || []) {
            const block = makeElement("section", "concept-section", "");

            block.append(
                makeElement("h2", "", section.title)
            );

            if (section.explanation) {
                block.append(
                    makeElement("p", "", section.explanation)
                );
            }

            if (section.type === "comparison") {
                const grid = makeElement("div", "thinking-grid", "");

                section.cards.forEach((card, index) => {
                    const box = makeElement(
                        "div",
                        `thinking-card ${index === 0 ? "fast-thinking" : "slow-thinking"}`,
                        ""
                    );

                    box.append(
                        makeElement("span", "thinking-icon", index === 0 ? "⚡" : "🔍"),
                        makeElement("h3", "", card.title),
                        makeElement("p", "", card.explanation)
                    );

                    const example = makeElement("div", "thinking-example", "");
                    example.append(
                        makeElement("strong", "", "💡 Example"),
                        renderExampleText(card.example)
                    );

                    box.append(example);
                    grid.append(box);
                });

                block.append(grid);
            }

            if (section.example) {
    const example = makeElement("div", "example-box", "");

    example.append(
        makeElement("h3", "", "💡 Example"),
        renderExampleText(section.example)
    );

    block.append(example);
}

            content.append(block);
        }

        const revision = makeElement("section", "revision-box", "");
        revision.append(
            makeElement("h2", "", "⭐ Quick Revision")
        );

        const list = document.createElement("ul");

        for (const point of notes.takeaways || []) {
            list.append(makeElement("li", "", point));
        }

        revision.append(list);
        content.append(revision);

        if (notes.questions?.length) {
    content.append(renderQuiz(notes.questions));
}
    await addCompletionTracker(lesson, content);
    await addLessonNavigation(lesson, content);

    } catch (error) {
        content.textContent = "Could not load this lesson.";
        console.error(error);
    }
}

function renderQuiz(questions) {
    const quiz = makeElement("section", "quiz-card", "");

    quiz.append(
        makeElement("h2", "", "📝 Practice Quiz"),
        makeElement("p", "", "Choose an answer to check your understanding.")
    );

    questions.forEach((q, index) => {
        const item = makeElement("div", "quiz-question", "");

        item.append(
            makeElement("h3", "", `${index + 1}. ${q.question}`)
        );

        const feedback = makeElement("p", "quiz-feedback", "");
        feedback.setAttribute("aria-live", "polite");

        q.options.forEach((option, optionIndex) => {
            const button = makeElement("button", "quiz-option", option);
            button.type = "button";

            button.addEventListener("click", () => {
                const correct = optionIndex === q.correct;

                feedback.className =
                    `quiz-feedback ${correct ? "correct" : "incorrect"}`;

                feedback.textContent =
                    `${correct ? "✅ Correct!" : "❌ Try again."} ${q.explanation}`;
            });

            item.append(button);
        });

        item.append(feedback);
        quiz.append(item);
    });

    return quiz;
}

async function addCompletionTracker(lesson, content) {
    try {
        const response = await fetch(
            `/api/modules/${lesson.module_id}/lessons`
        );

        if (!response.ok) return;

        const lessons = await response.json();

        const completed = JSON.parse(
            localStorage.getItem("completedLessons") || "[]"
        );

        const tracker = document.createElement("section");
        tracker.className = "completion-card";

        const heading = document.createElement("h2");
        heading.textContent = "🎯 Module Progress";

        const status = document.createElement("p");

        const progress = document.createElement("progress");
        progress.max = 100;

        const button = document.createElement("button");
        button.className = "complete-button";
        button.type = "button";

        function updateTracker() {
            const count = lessons.filter(item =>
                completed.includes(item.id)
            ).length;

            const percent = lessons.length
                ? Math.round((count / lessons.length) * 100)
                : 0;

            status.textContent =
                `${count} of ${lessons.length} lessons completed · ${percent}%`;

            progress.value = percent;

            button.textContent = completed.includes(lesson.id)
                ? "✅ Lesson Completed"
                : "✓ Mark as Complete";

            button.disabled = completed.includes(lesson.id);
        }

        button.addEventListener("click", () => {
            if (!completed.includes(lesson.id)) {
                completed.push(lesson.id);
                localStorage.setItem(
                    "completedLessons",
                    JSON.stringify(completed)
                );
            }

            updateTracker();
        });

        tracker.append(heading, status, progress, button);
        content.append(tracker);

        updateTracker();

    } catch (error) {
        console.error("Could not load progress", error);
    }
}

loadLesson();

function updateReadingProgress() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    document.getElementById("readingProgress").style.width =
        `${Math.min(100, Math.max(0, progress))}%`;
}

window.addEventListener("scroll", updateReadingProgress);
window.addEventListener("resize", updateReadingProgress);

function detectLanguage(code) {
    if (/<!DOCTYPE html|<\/?[a-z][^>]*>/i.test(code)) return "HTML";

    if (/\b(def |elif |import |print\(|input\(|True\b|False\b|None\b)/.test(code)) {
        return "Python";
    }

    if (/\b(const |let |function |console\.|=>)/.test(code)) {
        return "JavaScript";
    }

    if (/[.#][\w-]+\s*\{[\s\S]*?:/.test(code)) {
        return "CSS";
    }

    return "Code";
}

function highlightCode(code, language) {
    const fragment = document.createDocumentFragment();

    const patterns = language === "HTML"
        ? /(<!--[\s\S]*?-->|<\/?[\w!][^>]*>)/g
        : /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|#[^\n]*|\/\/[^\n]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

    const keywords = new Set([
        "def", "return", "if", "else", "elif", "for", "while",
        "in", "import", "from", "class", "try", "except",
        "True", "False", "None", "and", "or", "not",
        "const", "let", "function", "async", "await",
        "new", "throw", "null", "true", "false"
    ]);

    let lastIndex = 0;

    for (const match of code.matchAll(patterns)) {
        fragment.append(
            document.createTextNode(code.slice(lastIndex, match.index))
        );

        const token = match[0];
        let className = "";

        if (language === "HTML") {
            className = token.startsWith("<!--")
                ? "code-comment"
                : "code-tag";
        } else if (
            (language === "Python" && token.startsWith("#")) ||
            (language === "JavaScript" && token.startsWith("//"))
        ) {
            className = "code-comment";
        } else if (/^["'`]/.test(token)) {
            className = "code-string";
        } else if (/^\d/.test(token)) {
            className = "code-number";
        } else if (keywords.has(token)) {
            className = "code-keyword";
        }

        if (className) {
            const span = document.createElement("span");
            span.className = className;
            span.textContent = token;
            fragment.append(span);
        } else {
            fragment.append(document.createTextNode(token));
        }

        lastIndex = match.index + token.length;
    }

    fragment.append(
        document.createTextNode(code.slice(lastIndex))
    );

    return fragment;
}

function createCodeBlock(code, language = detectLanguage(code)) {
    const wrapper = document.createElement("div");
    wrapper.className = "code-block";

    const header = document.createElement("div");
    header.className = "code-header";

    const label = document.createElement("span");
    label.textContent = language;

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "copy-code";
    copy.textContent = "Copy Code";

    copy.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(code);
            copy.textContent = "Copied!";
        } catch {
            copy.textContent = "Select code to copy";
        }

        setTimeout(() => {
            copy.textContent = "Copy Code";
        }, 2000);
    });

    const pre = document.createElement("pre");
    const codeElement = document.createElement("code");

    codeElement.append(highlightCode(code, language));

    pre.append(codeElement);
    header.append(label, copy);
    wrapper.append(header, pre);

    return wrapper;
}

function renderExampleText(example) {
    const text = typeof example === "string"
        ? example
        : example?.code || "";

    const language = typeof example === "object" && example
        ? example.language
        : null;

    const looksLikeCode =
        /```/.test(text) ||
        (
            text.includes("\n") &&
            /^\s*(def |import |from |print\(|const |let |function |<|[a-zA-Z_]\w*\s*=)/m.test(text)
        ) ||
        Boolean(language);

    if (!looksLikeCode) {
        return makeElement("p", "", text);
    }

    const fenced = text.match(/^```(\w+)?\s*\n([\s\S]*?)\n?```$/);

    if (fenced) {
        return createCodeBlock(
            fenced[2],
            fenced[1] || detectLanguage(fenced[2])
        );
    }

    return createCodeBlock(text, language || detectLanguage(text));
}