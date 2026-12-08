// Select portfolio sections
const sections = document.querySelectorAll(
    ".about, .skills, .projects, .contact"
);

// Create animation observer
const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);

// Observe each section
sections.forEach((section) => {

    section.classList.add("reveal");

    observer.observe(section);

});