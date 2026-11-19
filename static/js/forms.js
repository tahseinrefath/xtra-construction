/* ==========================================================================
   FORMS - validates and sends the contact / quote forms with fetch()
   ========================================================================== */
(function () {
    "use strict";

    const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    document.querySelectorAll(".ajax-form").forEach((form) => {
        const status = form.querySelector(".form-status");
        const button = form.querySelector("button[type=submit]");

        const setError = (name, msg) => {
            const field = form.elements[name];
            if (!field) { return; }
            field.classList.toggle("invalid", Boolean(msg));
            const err = field.parentElement.querySelector(".err");
            if (err) { err.textContent = msg || ""; }
        };

        const clear = () => {
            ["name", "email", "message"].forEach((n) => setError(n, ""));
            status.textContent = "";
            status.className = "form-status";
        };

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            clear();

            const data = Object.fromEntries(new FormData(form).entries());
            let valid = true;
            if (!data.name.trim()) { setError("name", "Please enter your name."); valid = false; }
            if (!EMAIL.test(data.email.trim())) { setError("email", "Please enter a valid email address."); valid = false; }
            if (!data.message.trim()) { setError("message", "Please write a message."); valid = false; }
            if (!valid) { return; }

            button.disabled = true;
            try {
                const res = await fetch(form.action, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
                const json = await res.json();
                if (json.ok) {
                    status.textContent = json.message;
                    status.classList.add("ok");
                    form.reset();
                } else {
                    const errs = json.errors || {};
                    Object.keys(errs).forEach((k) => (k === "form" ? null : setError(k, errs[k])));
                    status.textContent = errs.form || "Please check the highlighted fields.";
                    status.classList.add("bad");
                }
            } catch (err) {
                status.textContent = "Network error. Please try again.";
                status.classList.add("bad");
            } finally {
                button.disabled = false;
            }
        });
    });
})();
