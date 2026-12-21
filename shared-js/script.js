
/* =================================
   1. Navigation Bar Scroll Effect
================================= */

const navbar = document.querySelector(".navbar");
const mainSection = document.querySelector(".main-section");

if (navbar && mainSection) {

    window.addEventListener("scroll", function () {

        if (mainSection.getBoundingClientRect().top <= 0) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });

}


/* =================================
   2. View More / View Less Modules
================================= */

const viewMoreBtn = document.getElementById("viewMoreBtn");
const extraModules = document.querySelectorAll(".extra-module");

if (viewMoreBtn) {

    viewMoreBtn.addEventListener("click", function () {

        // Show or hide extra modules
        extraModules.forEach(function (module) {
            module.classList.toggle("show");
        });

        // Change button text
        if (viewMoreBtn.textContent.trim() === "View More Modules") {
            viewMoreBtn.textContent = "View Less Modules";
        } else {
            viewMoreBtn.textContent = "View More Modules";
        }

    });

}
