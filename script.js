// ===============================================
// SELECT ELEMENTS
// ===============================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const header = document.querySelector("header");

// ===============================================
// ACTIVE NAVIGATION
// ===============================================

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// ===============================================
// SMOOTH SCROLLING
// ===============================================

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const targetID = this.getAttribute("href");

        const targetSection = document.querySelector(targetID);

        window.scrollTo({

            top: targetSection.offsetTop - 80,

            behavior: "smooth"

        });

    });

});

// ===============================================
// HEADER SHADOW ON SCROLL
// ===============================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.boxShadow = "0 6px 18px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";

    }

});

// ===============================================
// FADE-IN ANIMATION
// ===============================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

},
{
    threshold: 0.2
});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(60px)";

    section.style.transition = "all .8s ease";

    observer.observe(section);

});

// ===============================================
// SCROLL TO TOP BUTTON
// ===============================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.right = "25px";
topButton.style.bottom = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.background = "#1E3A8A";
topButton.style.color = "white";
topButton.style.fontSize = "24px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================================
// BUTTON HOVER EFFECT
// ===============================================

topButton.addEventListener("mouseover", () => {

    topButton.style.background = "#3B82F6";

});

topButton.addEventListener("mouseleave", () => {

    topButton.style.background = "#1E3A8A";

});

// ===============================================
// CURRENT YEAR IN FOOTER (OPTIONAL)
// ===============================================

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = `© ${year} Vinayak K. All Rights Reserved.`;

}