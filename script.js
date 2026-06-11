/* ==========================================================
   Portfolio interactions
   Mobile navigation, active links, reveal animation, and form validation.
   ========================================================== */

const siteHeader = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

// Mobile menu toggle.
navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    });
});

// Header shadow and back-to-top visibility.
const handleScrollUI = () => {
    const isScrolled = window.scrollY > 20;
    siteHeader.classList.toggle("scrolled", isScrolled);
    backToTop.classList.toggle("show", window.scrollY > 520);
};

window.addEventListener("scroll", handleScrollUI);
handleScrollUI();

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Highlight the navigation item for the section currently in view.
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
            navLinks.forEach((link) => link.classList.remove("active"));
            if (activeLink) activeLink.classList.add("active");
        });
    },
    {
        rootMargin: "-42% 0px -52% 0px",
        threshold: 0,
    }
);

sections.forEach((section) => sectionObserver.observe(section));

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.16,
    }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Contact form validation. This demo keeps everything client-side.
const validators = {
    name(value) {
        if (!value.trim()) return "Please enter your name.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
    },
    email(value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) return "Please enter your email.";
        if (!emailPattern.test(value.trim())) return "Please enter a valid email address.";
        return "";
    },
    message(value) {
        if (!value.trim()) return "Please enter your message.";
        if (value.trim().length < 10) return "Message must be at least 10 characters.";
        return "";
    },
};

const showFieldError = (field, message) => {
    const error = field.nextElementSibling;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
};

const validateField = (field) => {
    const validator = validators[field.name];
    if (!validator) return true;

    const message = validator(field.value);
    showFieldError(field, message);
    return !message;
};

contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
        validateField(field);
        formStatus.textContent = "";
    });
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = Array.from(contactForm.querySelectorAll("input, textarea"));
    const isValid = fields.every(validateField);

    if (!isValid) {
        formStatus.textContent = "Please fix the highlighted fields.";
        formStatus.style.color = "var(--danger)";
        return;
    }

    const nameField = contactForm.elements.name;
    const emailField = contactForm.elements.email;
    const messageField = contactForm.elements.message;
    const name = encodeURIComponent(nameField.value.trim());
    const email = encodeURIComponent(emailField.value.trim());
    const message = encodeURIComponent(messageField.value.trim());
    const subject = encodeURIComponent(`Portfolio contact from ${nameField.value.trim()}`);
    const body = `Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;

    formStatus.textContent = "Opening Gmail...";
    formStatus.style.color = "var(--accent)";
    window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=champanerishlok122@gmail.com&su=${subject}&body=${body}`,
        "_blank",
        "noopener"
    );
    contactForm.reset();
});
