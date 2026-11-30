document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // 2. Dynamic Copyright Year
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 3. Contact Form Handling
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Prevents page reload

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formStatus.style.color = "#dc2626";
            formStatus.textContent = "Please fill out all fields.";
            return;
        }

        // Simulate sending the message (Replace with a service like Formspree or EmailJS for real emails)
        formStatus.style.color = "#16a34a";
        formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
        
        // Reset the form fields
        contactForm.reset();

        // Clear the status message after 5 seconds
        setTimeout(() => {
            formStatus.textContent = "";
        }, 5000);
    });
});
