const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");

feedbackForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = feedbackForm.querySelector("button[type=submit]");
    const payload = {
        category: document.getElementById("feedbackCategory").value,
        page: document.getElementById("feedbackPage").value.trim(),
        message: document.getElementById("feedbackMessage").value.trim()
    };
    if (!payload.page || !payload.message) {
        feedbackStatus.textContent = "Please complete every field.";
        return;
    }
    button.disabled = true;
    feedbackStatus.textContent = "Submitting...";
    try {
        const response = await fetch("/api/beta-feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("Feedback could not be saved");
        const result = await response.json();
        feedbackForm.reset();
        feedbackStatus.textContent = `Thank you! Your report number is ${result.id}.`;
    } catch {
        feedbackStatus.textContent = "Feedback could not be saved. Please try again.";
    } finally {
        button.disabled = false;
    }
});
