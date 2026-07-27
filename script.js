document.addEventListener("DOMContentLoaded", () => {
    // ==========================
    // MENU MOBILE
    // ==========================
    const menuBtn = document.getElementById("menu-btn");
    const nav = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll("nav a");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");
            
            // Switch burger icon
            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                const icon = menuBtn.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    // ==========================
    // HEADER SCROLL
    // ==========================
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    });

    // ==========================
    // FILTRE PORTFOLIO
    // ==========================
    const filterButtons = document.querySelectorAll(".portfolio-filter button");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.dataset.filter;

            portfolioItems.forEach(item => {
                if (filter === "all" || item.classList.contains(filter)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // ==========================
    // ANIMATION AU SCROLL
    // ==========================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll("section").forEach(section => {
        section.classList.add("hidden");
        observer.observe(section);
    });

    // ==========================
    // BOUTON RETOUR EN HAUT
    // ==========================
    const topButton = document.createElement("button");
    topButton.innerHTML = "↑";
    topButton.className = "top-button";
    topButton.setAttribute("aria-label", "Retour en haut de page");
    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topButton.classList.add("visible");
        } else {
            topButton.classList.remove("visible");
        }
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // ==========================
    // ANNÉE AUTOMATIQUE FOOTER
    // ==========================
    const footerYear = document.getElementById("footer-year");
    if (footerYear) {
        footerYear.textContent = `© ${new Date().getFullYear()} Maison Bloom - Tous droits réservés.`;
    }

    // ==========================
    // EMAILJS INTEGRATION
    // ==========================
    if (typeof emailjs !== 'undefined') {
        emailjs.init("f9p2Tz6H-4TvJic2G");

        const form = document.getElementById("contact-form");
        const message = document.getElementById("form-message");

        if (form && message) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();

                message.style.color = "#555";
                message.textContent = "Envoi en cours...";

                emailjs.sendForm("service_iihmg93", "template_0428i45", this)
                    .then(() => {
                        return emailjs.sendForm("service_iihmg93", "template_g8r1kta", form);
                    })
                    .then(() => {
                        message.style.color = "purple";
                        message.textContent = "Votre message a bien été envoyé ! Vérifiez vos spams !";
                        form.reset();
                    })
                    .catch((error) => {
                        console.error("Erreur EmailJS :", error);
                        message.style.color = "red";
                        message.textContent = "Une erreur est survenue lors de l'envoi du message.";
                    });
            });
        }
    }
});