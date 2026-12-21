
/* ==============================
   1. Mobile Portal Elements
============================== */

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileSidebar = document.getElementById("mobileSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const closeSidebarButton = document.getElementById("closeSidebar");

const mobileContent = document.getElementById("mobileContent");

const leaveMenuToggle = document.getElementById("leaveMenuToggle");
const leaveSubmenu = document.getElementById("leaveSubmenu");
const leaveViewButtons = document.querySelectorAll("[data-leave-view]");

const moduleButtons = document.querySelectorAll(
    ".mobile-sidebar-menu [data-module]"
);

let sidebarClosing = false;


/* ==============================
   2. Open Mobile Sidebar
============================== */

function openMobileSidebar() {

    if (sidebarClosing) return;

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
   5. Highlight Selected Module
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
   6. Main Content Animation
============================== */

function animateMobileContent() {

    const stepNavigation = mobileContent.querySelectorAll(
        ".mobile-leave-step-nav, .mobile-step-nav"
    );

    stepNavigation.forEach(function(nav) {

        const stepDetails = nav.closest(".step-details");

        if (stepDetails) {

            stepDetails.appendChild(nav);

        }

    });

    mobileContent.classList.remove("content-animation");

    void mobileContent.offsetWidth;

    mobileContent.classList.add("content-animation");

}


/* ==============================
   7. Display Selected Module
============================== */

function showMobileModule(moduleName) {

    const moduleButton = document.querySelector(
        `.mobile-sidebar-menu [data-module="${moduleName}"]`
    );

    // Leave has a dropdown instead of a normal module button
    if (!moduleButton && moduleName !== "leaves") return;

    const moduleTitle = moduleButton
        ? moduleButton.textContent.trim()
        : "Leave";

    mobileContent.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = moduleTitle;

    mobileContent.appendChild(heading);


    // Display Selected Module Content

    if (moduleName === "leaves") {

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
   8. Module Navigation
============================== */

// Leave dropdown
leaveMenuToggle.addEventListener("click", function() {

    const isExpanded =
        leaveMenuToggle.getAttribute("aria-expanded") === "true";

    leaveSubmenu.hidden = isExpanded;

    leaveMenuToggle.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

});


// Leave submenu navigation
leaveViewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedView = button.dataset.leaveView;

        if (selectedView === "overview") {

            showMobileModule("leaves");

        } else if (selectedView === "apply") {

            showMobileApplyLeaveGuide();

        }

        closeMobileSidebar();

    });

});


// Other module navigation
moduleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const moduleName = button.dataset.module;

        showMobileModule(moduleName);

        closeMobileSidebar();

    });

});


/* ==============================
   9. Keyboard Navigation
============================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !mobileSidebar.hidden) {

        closeMobileSidebar();

    }

});


/* ==============================
   10. Scroll to Guide Top
============================== */

function scrollToMobileGuideTop() {

    const guideContent = document.querySelector(
        "#mobileContent .guide-content"
    );

    if (guideContent) {

        guideContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}
