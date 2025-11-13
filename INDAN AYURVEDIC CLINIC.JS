document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');
    const heroButtons = document.querySelectorAll('.cta-buttons a[href^="#"], .cta-section a[href^="#"]');
    const appointmentForm = document.querySelector(".contact-form form");
    const clinicEmail = "indianayurvedicclinicmasirah@gmail.com";

    function smoothScroll(event) {
        const targetId = event.currentTarget.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const section = document.querySelector(targetId);
        if (section) {
            event.preventDefault();
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    [...navLinks, ...heroButtons].forEach((link) => link.addEventListener("click", smoothScroll));

    if (appointmentForm) {
        let statusBox = document.createElement("div");
        statusBox.className = "form-status";
        statusBox.style.display = "none";
        appointmentForm.appendChild(statusBox);

        appointmentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(appointmentForm);
            const name = (formData.get("name") || "").trim();
            const phone = (formData.get("phone") || "").trim();
            const email = (formData.get("email") || "").trim();
            const preferredDate = formData.get("date") || "";
            const message = (formData.get("message") || "").trim();

            if (!name || !phone) {
                showStatus("Please provide both your name and contact number so we can reach you.", "error");
                return;
            }

            const summaryLines = [
                `New appointment request from ${name}`,
                "",
                `Phone: ${phone}`,
                email ? `Email: ${email}` : "",
                preferredDate ? `Preferred Date: ${preferredDate}` : "",
                "",
                "Health Concern / Notes:",
                message || "Not specified",
            ].filter(Boolean);

            const mailSubject = encodeURIComponent(`Appointment Request - ${name}`);
            const mailBody = encodeURIComponent(summaryLines.join("\n"));
            const mailtoLink = `mailto:${clinicEmail}?subject=${mailSubject}&body=${mailBody}`;

            showStatus("Thank you! Your request is ready to send. We opened your email app with all the details—please just hit send.", "success");

            // Open the user's default mail client with a pre-filled message.
            window.open(mailtoLink, "_blank");

            appointmentForm.reset();
        });

        function showStatus(message, type) {
            statusBox.textContent = message;
            statusBox.classList.remove("success", "error");
            statusBox.classList.add(type);
            statusBox.style.display = "block";
            statusBox.style.opacity = "1";

            if (type === "success") {
                setTimeout(() => {
                    statusBox.style.opacity = "0";
                    setTimeout(() => {
                        statusBox.style.display = "none";
                        statusBox.style.opacity = "";
                    }, 400);
                }, 6000);
            }
        }
    }
});
