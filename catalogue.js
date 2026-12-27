async function loadCatalogue() {
    const select = document.getElementById("semesterSelect");
    const grid = document.getElementById("catalogueGrid");
    const nav = document.getElementById("semesterNav");
    if (!select || !grid || !nav) return;

    async function get(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Could not load catalogue");
        return response.json();
    }
    function el(tag, text, className = "") {
        const node = document.createElement(tag);
        node.textContent = text;
        node.className = className;
        return node;
    }

    try {
        const [semesters, subjects] = await Promise.all([
            get("/api/semesters"), get("/api/subjects")
        ]);
        if (!semesters.length) return;
        select.replaceChildren();
        nav.replaceChildren();
        const home = el("a", "Home", "home-link");
        home.href = "index.html#home";
        nav.append(home);
        for (const semester of semesters) {
            const option = el("option", semester.name);
            option.value = String(semester.id);
            select.append(option);
            const group = el("details", "", "semester-group");
            group.append(el("summary", semester.name));
            const links = el("div", "", "semester-links");
            const browse = el("a", "Browse subjects");
            browse.href = `index.html?semester=${semester.id}#subjects`;
            links.append(browse);
            for (const subject of subjects.filter(s => s.semester_id === semester.id)) {
                const link = el("a", subject.name);
                link.href = `subject.html?id=${subject.id}`;
                links.append(link);
            }
            group.append(links);
            nav.append(group);
        }
        const requested = new URLSearchParams(location.search).get("semester");
        select.value = semesters.some(s => String(s.id) === requested)
            ? requested : String(semesters[0].id);

        function render() {
            grid.replaceChildren();
            const list = subjects.filter(s => String(s.semester_id) === select.value);
            for (const [index, subject] of list.entries()) {
                const card = el("div", "", `subject-card subject-${index % 7 + 1}`);
                const top = el("div", "", "card-top");
                const icons = {
    1: "fa-regular fa-lightbulb",
    2: "fa-solid fa-terminal",
    3: "fa-solid fa-code",
    4: "fa-solid fa-sitemap",
    5: "fa-solid fa-window-maximize",
    6: "fa-solid fa-wand-magic-sparkles",
    7: "fa-solid fa-comment"
};

const icon = el("span", "", "subject-icon");
const symbol = document.createElement("i");

symbol.className = icons[subject.id] || "fa-solid fa-book";
symbol.setAttribute("aria-hidden", "true");

icon.append(symbol);

top.append(
    icon,
    el("span", String(index + 1).padStart(2, "0"), "subject-number")
);
                const link = el("a", "Open subject →");
                link.href = `subject.html?id=${subject.id}`;
                card.append(top, el("h3", subject.name),
                    el("p", "Lesson notes · Module revision"), link);
                grid.append(card);
            }
            if (!list.length) grid.append(el("p", "No subjects published for this semester yet."));
            for (const group of nav.querySelectorAll("details")) {
                const selected = group.querySelector("a")?.href.includes(`semester=${select.value}#`);
                group.open = Boolean(selected);
            }
        }
        select.addEventListener("change", () => {
            const url = new URL(location.href);
            url.searchParams.set("semester", select.value);
            history.replaceState(null, "", url);
            render();
            document.dispatchEvent(new CustomEvent("semesterChanged", { detail: select.value }));
        });
        render();
        document.dispatchEvent(new CustomEvent("semesterChanged", { detail: select.value }));
    } catch (error) {
        console.error(error);
        // Keep the original subject cards available if the catalogue cannot load.
    }
}
loadCatalogue();
