
// MOBILE NAVIGATION


const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }
    // Close mobile menu when the page is scrolled
            window.addEventListener("scroll", function () {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }, { passive: true });
}

// DYNAMIC COPYRIGHT YEAR

const year = new Date().getFullYear();

const footerYear = document.querySelector("#copyright-year");

if (footerYear) {
    footerYear.textContent = year;
}

// WEBSITE LOAD MESSAGE

console.log("Welcome to my Data Analytics Portfolio!");

