/*==========================================
    PORTFOLIO JAVASCRIPT
    Developer : Mudrakola Deepa
==========================================*/

// ==============================
// Dark Mode
// ==============================

const darkBtn = document.getElementById("darkMode");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const icon = darkBtn.querySelector("i");

    if (document.body.classList.contains("dark-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});

// ==============================
// Sticky Header
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.05)";

    }

});

// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show");

});

// Close menu after clicking link

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

    });

});

// ==============================
// Scroll To Top Button
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// Reveal Animation
// ==============================

const revealElements = document.querySelectorAll(

".skill-card, .project-card, .achievement-card, .stat-card"

);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "0.6s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ==============================
// Statistics Counter
// ==============================

const counters = document.querySelectorAll(".stat-card h2");

const speed = 100;

function startCounter() {

    counters.forEach(counter => {

        const target = parseInt(counter.innerText);

        let count = 0;

        const updateCounter = () => {

            const increment = Math.ceil(target / speed);

            count += increment;

            if (count < target) {

                counter.innerText = count + "+";

                requestAnimationFrame(updateCounter);

            } else {

                if (counter.innerText.includes("%")) {

                    counter.innerText = target + "%";

                } else {

                    counter.innerText = target + "+";

                }

            }

        };

        updateCounter();

    });

}

startCounter();

// ==============================
// Active Navigation
// ==============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(nav => nav.classList.remove("active"));

        this.classList.add("active");

    });

});

// ==============================
// Console Message
// ==============================

console.log("Portfolio Loaded Successfully 🚀");