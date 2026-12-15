
/* ==============================
   1. Mobile Portal Elements
============================== */

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileSidebar = document.getElementById("mobileSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const closeSidebarButton = document.getElementById("closeSidebar");

const mobileContent = document.getElementById("mobileContent");

const moreMenuButton = document.getElementById("moreMenuButton");
const mobileMoreMenu = document.getElementById("mobileMoreMenu");

const moduleButtons = document.querySelectorAll("[data-module]");

let sidebarClosing = false;


/* ==============================
   2. Open Mobile Sidebar
============================== */

function openMobileSidebar() {

    if (sidebarClosing) return;

    closeMoreMenu();

    mobileSidebar.hidden = false;
    sidebarOverlay.hidden = false;

    document.body.classList.add("sidebar-open");

    mobileMenuToggle.setAttribute("aria-expanded", "true");

    closeSidebarButton.focus();

}


/* ==============================
   3. Close Mobile Sidebar
============================== */

async function closeMobileSidebar() {

    if (mobileSidebar.hidden || sidebarClosing) return;

    sidebarClosing = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion) {

        const sidebarAnimation = mobileSidebar.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-100%)" }
            ],
            {
                duration: 250,
                easing: "ease-in",
                fill: "forwards"
            }
        );

        const overlayAnimation = sidebarOverlay.animate(
            [
                { opacity: 1 },
                { opacity: 0 }
            ],
            {
                duration: 250,
                fill: "forwards"
            }
        );

        await Promise.all([
            sidebarAnimation.finished,
            overlayAnimation.finished
        ]);

        mobileSidebar.hidden = true;
        sidebarOverlay.hidden = true;

        sidebarAnimation.cancel();
        overlayAnimation.cancel();

    } else {

        mobileSidebar.hidden = true;
        sidebarOverlay.hidden = true;

    }

    document.body.classList.remove("sidebar-open");

    mobileMenuToggle.setAttribute("aria-expanded", "false");

    mobileMenuToggle.focus();

    sidebarClosing = false;

}


/* ==============================
   4. Sidebar Event Listeners
============================== */

mobileMenuToggle.addEventListener("click", openMobileSidebar);

closeSidebarButton.addEventListener("click", closeMobileSidebar);

sidebarOverlay.addEventListener("click", closeMobileSidebar);


/* ==============================
   5. More Modules Menu
============================== */

function openMoreMenu() {

    mobileMoreMenu.hidden = false;

    moreMenuButton.setAttribute("aria-expanded", "true");

}


function closeMoreMenu() {

    mobileMoreMenu.hidden = true;

    moreMenuButton.setAttribute("aria-expanded", "false");

}


moreMenuButton.addEventListener("click", function() {

    if (mobileMoreMenu.hidden) {

        openMoreMenu();

    } else {

        closeMoreMenu();

    }

});


/* Close More Menu When Clicking Outside */

document.addEventListener("click", function(event) {

    if (
        !mobileMoreMenu.hidden &&
        !mobileMoreMenu.contains(event.target) &&
        !moreMenuButton.contains(event.target)
    ) {

        closeMoreMenu();

    }

});


/* ==============================
   6. Highlight Selected Module
============================== */

function highlightMobileModule(moduleName) {

    moduleButtons.forEach(function(button) {

        const isActive = button.dataset.module === moduleName;

        button.classList.toggle("active", isActive);

        if (isActive) {

            button.setAttribute("aria-current", "page");

        } else {

            button.removeAttribute("aria-current");

        }

    });

}


/* ==============================
   7. Main Content Animation
============================== */

function animateMobileContent() {

    // Move step navigation buttons below the screenshots
    const stepNavigation = mobileContent.querySelectorAll(
        ".mobile-leave-step-nav, .mobile-step-nav"
    );

    stepNavigation.forEach(function(nav) {

        const stepDetails = nav.closest(".step-details");

        if (stepDetails) {

            stepDetails.appendChild(nav);

        }

    });


    // Main content animation
    mobileContent.classList.remove("content-animation");

    void mobileContent.offsetWidth;

    mobileContent.classList.add("content-animation");

}


/* ==============================
   8. Display Selected Module
============================== */

function showMobileModule(moduleName) {

    const moduleButton = document.querySelector(
        `.mobile-sidebar-menu [data-module="${moduleName}"]`
    );

    if (!moduleButton) return;

    const moduleTitle = moduleName === "dashboard"
        ? "Dashboard"
        : moduleButton.textContent.trim();

    mobileContent.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = moduleTitle;

    mobileContent.appendChild(heading);


    // Display Selected Module Content
    if (moduleName === "dashboard") {

        showMobileDashboard();

    } else if (moduleName === "attendance") {

        showMobileAttendance();

    } else if (moduleName === "leaves") {

        showMobileLeaves();

    } else if (moduleName === "payroll") {

        showMobilePayroll();

    } else if (moduleName === "wfh") {

        showMobileWFH();

    } else if (moduleName === "claims") {

        showMobileClaims();

    } else if (moduleName === "performance") {

        showMobilePerformance();

    } else if (moduleName === "evaluations") {

        showMobileEvaluations();

    } else if (moduleName === "teams") {

        showMobileTeams();

    } else if (moduleName === "profile") {

        showMobileProfile();

    } else if (moduleName === "alerts") {

        showMobileAlerts();

    } else if (moduleName === "settings") {

        showMobileSettings();

    }


    document.title =
        moduleTitle + " | VAura Self Portal Mobile Guide";

    highlightMobileModule(moduleName);

    animateMobileContent();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   9. Module Navigation
============================== */

moduleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const moduleName = button.dataset.module;

        showMobileModule(moduleName);

        closeMobileSidebar();

        closeMoreMenu();

    });

});


/* ==============================
   10. Keyboard Navigation
============================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        if (!mobileSidebar.hidden) {

            closeMobileSidebar();

        } else if (!mobileMoreMenu.hidden) {

            closeMoreMenu();

            moreMenuButton.focus();

        }

    }

});


/* ==============================
   11. Default Module
============================== */

showMobileModule("dashboard");
