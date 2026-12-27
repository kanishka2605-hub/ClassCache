function showSelectedSection() {
    const selectedId = window.location.hash.slice(1);

    document.querySelectorAll(
        ".subject-details, .summary-section, .module-section"
    ).forEach(section => {
        section.hidden = section.id !== selectedId;
    });
}

window.addEventListener("hashchange", showSelectedSection);

showSelectedSection();

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const resultsList = document.getElementById("searchResultsList");

let searchIndex = null;
let searchRequest = 0;

async function fetchSearchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load search data.");
    }

    return response.json();
}

async function buildSearchIndex() {
    const subjects = await fetchSearchData("/api/subjects");
    const entries = [];

    await Promise.all(subjects.map(async subject => {
        const subjectUrl = `subject.html?id=${subject.id}`;

        entries.push({
            type: "Subject",
            title: subject.name,
            context: "",
            url: subjectUrl
        });

        const modules = await fetchSearchData(
            `/api/subjects/${subject.id}/modules`
        );

        await Promise.all(modules.map(async module => {
            const context =
                `${subject.name} · Module ${module.module_number}`;

            entries.push({
                type: "Module",
                title: module.title,
                context,
                url: `revision.html?module=${module.id}`
            });

            const lessons = await fetchSearchData(
                `/api/modules/${module.id}/lessons`
            );

            for (const lesson of lessons) {
                entries.push({
                    type: "Lesson",
                    title: lesson.title,
                    context: `${context} · ${lesson.lesson_number}`,
                    url: `lesson.html?id=${lesson.id}`
                });
            }
        }));
    }));

    return entries;
}

function displaySearchResults(matches) {
    resultsList.replaceChildren();

    if (matches.length === 0) {
        resultsList.textContent = "No matching subjects, modules or lessons found.";
        return;
    }

    const count = document.createElement("p");
    count.textContent = `${matches.length} results found`;
    resultsList.append(count);

    for (const item of matches) {
        const card = document.createElement("a");
        card.className = "search-result-card";
        card.href = item.url;

        const label = document.createElement("small");
        label.textContent = item.type;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const context = document.createElement("p");
        context.textContent = item.context;

        card.append(label, title, context);
        resultsList.append(card);
    }
}

searchForm.addEventListener("submit", async event => {
    event.preventDefault();

    const request = ++searchRequest;
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        searchResults.hidden = true;
        return;
    }

    searchResults.hidden = false;
    resultsList.textContent = "Searching...";
    searchResults.scrollIntoView({ behavior: "smooth" });

    try {
        if (!searchIndex) {
            searchIndex = await buildSearchIndex();
        }

        if (request !== searchRequest) return;

        const words = query.split(/\s+/);

        const matches = searchIndex.filter(item => {
            const text = `${item.title} ${item.context} ${item.type}`
                .toLowerCase();

            return words.every(word => text.includes(word));
        });

        displaySearchResults(matches);
    } catch (error) {
        if (request !== searchRequest) return;
        resultsList.textContent =
            "Search could not load. Please try again.";
        console.error(error);
    }
});

searchInput.addEventListener("input", () => {
    searchRequest++;

    if (!searchInput.value.trim()) {
        searchResults.hidden = true;
    }
});

function initializeProfessionalProfile() {
    const byId = id => document.getElementById(id);

    const toggle = byId("themeToggle");
    const profileToggle = byId("profileToggle");
    const menu = byId("profileMenu");
    const dialog = byId("profileDialog");
    const form = byId("profileForm");

    if (!toggle || !profileToggle || !menu || !dialog || !form) {
        return;
    }

    function readProfile() {
        const defaults = {
            name: "Student",
            role: "Student",
            bio: "Learning on ClassCache",
            semester: 1
        };

        try {
            return {
                ...defaults,
                ...JSON.parse(
                    localStorage.getItem("classcacheProfile") || "{}"
                )
            };
        } catch {
            return defaults;
        }
    }

    let profile = readProfile();
    let theme = localStorage.getItem("classcacheTheme") || "light";

    function applyTheme() {
        document.documentElement.dataset.theme = theme;

        toggle.textContent = theme === "dark" ? "☀️" : "🌙";
        toggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    toggle.addEventListener("click", () => {
        theme = theme === "dark" ? "light" : "dark";
        localStorage.setItem("classcacheTheme", theme);
        applyTheme();
    });

    function renderProfile() {
        const initials = profile.name.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part[0]?.toUpperCase() || "")
            .join("");

        byId("headerName").textContent = profile.name;
        byId("menuName").textContent = profile.name;
        byId("menuRole").textContent = profile.role;
        byId("menuBio").textContent = profile.bio;
        byId("menuSemester").textContent = profile.semester;

        byId("profileAvatar").textContent = initials || "CC";
        byId("menuAvatar").textContent = initials || "CC";

        try {
            const completed = JSON.parse(
                localStorage.getItem("completedLessons") || "[]"
            );

            byId("menuCompleted").textContent = Array.isArray(completed)
                ? new Set(completed.map(String)).size
                : 0;
        } catch {
            byId("menuCompleted").textContent = "0";
        }
    }

    function closeMenu() {
        menu.hidden = true;
        profileToggle.setAttribute("aria-expanded", "false");
    }

    profileToggle.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
        profileToggle.setAttribute("aria-expanded", String(!menu.hidden));
        renderProfile();
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".profile-wrapper")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    byId("editProfile").addEventListener("click", () => {
        byId("editName").value = profile.name;
        byId("editRole").value = profile.role;
        byId("editBio").value = profile.bio;
        byId("editSemester").value = profile.semester;

        closeMenu();
        dialog.showModal();
    });

    byId("cancelProfile").addEventListener("click", () => {
        dialog.close();
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = byId("editName").value.trim();
        const role = byId("editRole").value.trim();

        if (!name || !role) return;

        profile = {
            name,
            role,
            bio: byId("editBio").value.trim(),
            semester: Number(byId("editSemester").value)
        };

        localStorage.setItem(
            "classcacheProfile",
            JSON.stringify(profile)
        );

        renderProfile();
        dialog.close();
    });

    applyTheme();
    renderProfile();
}

initializeProfessionalProfile();