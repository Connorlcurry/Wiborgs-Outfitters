document.addEventListener("DOMContentLoaded", () => {

    // Script for navigation bar dropdown menu
    const navbarToggle = document.querySelector(".navbar-toggle");
    const navbarLinks = document.querySelector(".navbar-links");

    if (navbarToggle && navbarLinks) {

        const closeNavbar = () => {

            navbarToggle.setAttribute("aria-expanded", "false");
            navbarToggle.setAttribute("aria-label", "Open navigation menu");
            navbarLinks.classList.remove("is-open");

        };

        navbarToggle.addEventListener("click", () => {

            const isOpen = navbarToggle.getAttribute("aria-expanded") === "true";

            navbarToggle.setAttribute("aria-expanded", String(!isOpen));
            navbarToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
            navbarLinks.classList.toggle("is-open", !isOpen);

        });

        navbarLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", closeNavbar);

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 800) {

                closeNavbar();

            }

        });

    };

    // Script for Read More button on home page
    const readMoreButton = document.getElementById("read-more-btn");

    if (readMoreButton) {

        const dots = document.getElementById("dots");
        const moreContent = document.getElementById("read-more-content");

        readMoreButton.addEventListener("click", () => {

            const isExpanded = readMoreButton.getAttribute("aria-expanded") === "true";

            readMoreButton.setAttribute("aria-expanded", String(!isExpanded));
            dots.hidden = !isExpanded;
            moreContent.hidden = isExpanded;
            readMoreButton.textContent = isExpanded ? "Read More" : "Read Less";

        });
    }

    // Script for product row carousels on product page
    const carousels = document.querySelectorAll(".product-carousel");

    carousels.forEach((carousel) => {

        const row = carousel.querySelector(".product-row");
        const buttons = carousel.querySelectorAll(".product-carousel-button");

        const updateButtons = () => {

            const maxScroll = row.scrollWidth - row.clientWidth;
            const atStart = row.scrollLeft <= 1;
            const atEnd = row.scrollLeft >= maxScroll - 1;

            buttons.forEach((button) => {

                const isPrevious = button.dataset.direction === "-1";

                button.disabled = isPrevious ? atStart : atEnd;
                button.hidden = maxScroll <= 1;

            });

        };

        buttons.forEach((button) => {

            button.addEventListener("click", () => {

                const direction = button.dataset.direction === "-1" ? -1 : 1;

                row.scrollBy({

                    left: direction * row.clientWidth * 0.8,
                    behavior: "smooth"

                });

            });

        });

        row.addEventListener("scroll", updateButtons);
        updateButtons();
        window.addEventListener("resize", updateButtons);

    });

    // Script for contact forms
    const setupWhatsAppForm = (formId, nameId, messageId) => {

        const form = document.getElementById(formId);

        if (!form) {

            return;

        }

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!form.checkValidity()) {

                form.reportValidity();
                return;

            }

            const whatsNum = "27715975124";
            const contactName = document.getElementById(nameId).value.trim();
            const contactMessage = document.getElementById(messageId).value.trim();

            const formattedContactMessage =
                `Hi there, my name is ${contactName}.\n${contactMessage}`;

            const whatsappURL =
                `https://wa.me/${whatsNum}?text=${encodeURIComponent(formattedContactMessage)}`;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");

        });

    };

    setupWhatsAppForm("contactForm", "cf-name", "cf-message");
    setupWhatsAppForm("productForm", "pc-name", "pc-message");

});