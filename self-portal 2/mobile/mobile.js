
/* ==============================
   1. Mobile Portal Elements
============================== */

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileSidebar = document.getElementById("mobileSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const closeSidebarButton = document.getElementById("closeSidebar");

const mobileContent = document.getElementById("mobileContent");

const dropdownToggles = document.querySelectorAll(
    ".mobile-sidebar-menu .sidebar-module-toggle"
);

const overviewButtons = document.querySelectorAll(
    ".mobile-sidebar-menu [data-overview]"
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
   5. Highlight Selected Overview
============================== */

function highlightMobileModule(moduleName) {

    // Clear active state from all guide items
    document.querySelectorAll(
        ".mobile-sidebar-menu [data-guide]"
    ).forEach(function(button) {

        button.classList.remove("active");

    });


    // Highlight the selected Overview item
    overviewButtons.forEach(function(button) {

        const isActive =
            button.dataset.overview === moduleName;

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

    let moduleTitle = "";

    if (moduleName === "leaves") {

        moduleTitle = "Leave";

    } else if (moduleName === "wfh") {

        moduleTitle = "Work From Home";

    } else if (moduleName === "payroll") {

        moduleTitle = "Payroll";

    } else if (moduleName === "claims") {

        moduleTitle = "Claims (Reimbursement)";

    } else if (moduleName === "performance") {

        moduleTitle = "Performance";

    } else if (moduleName === "evaluations") {

        moduleTitle = "Evaluations";

    } else if (moduleName === "teams") {

        moduleTitle = "My Teams";

    } else if (moduleName === "settings") {

        moduleTitle = "Settings";

    }

    if (moduleTitle === "") return;

    mobileContent.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = moduleTitle;

    mobileContent.appendChild(heading);


    // Display selected module content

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
   8. Module Dropdown Navigation
============================== */

// Open and close module dropdowns

dropdownToggles.forEach(function(button) {

    button.addEventListener("click", function() {

        const submenuId = button.getAttribute("aria-controls");

        const submenu = document.getElementById(submenuId);

        const isExpanded =
            button.getAttribute("aria-expanded") === "true";


        // Close all other dropdowns

        dropdownToggles.forEach(function(otherButton) {

            const otherSubmenuId =
                otherButton.getAttribute("aria-controls");

            const otherSubmenu =
                document.getElementById(otherSubmenuId);

            otherButton.setAttribute("aria-expanded", "false");

            otherSubmenu.hidden = true;

        });


        // Open the selected dropdown

        if (!isExpanded) {

            submenu.hidden = false;

            button.setAttribute("aria-expanded", "true");

        }

    });

});


// Leave submenu navigation

document.querySelectorAll(
    '#leaveSubmenu [data-overview], #leaveSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "leaves") {

            showMobileModule("leaves");

        } else if (button.dataset.guide === "apply-leave") {

            showMobileApplyLeaveGuide();

        }

        closeMobileSidebar();

    });

});

/* ==============================
   WFH Submenu Navigation
============================== */

document.querySelectorAll(
    '#wfhSubmenu [data-overview], #wfhSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "wfh") {

            showMobileModule("wfh");

        } else if (button.dataset.guide === "apply-wfh") {

            showMobileApplyWFHGuide();

        }

        closeMobileSidebar();

    });

});

/* ==============================
   Payroll Submenu Navigation
============================== */

document.querySelectorAll(
    '#payrollSubmenu [data-overview], #payrollSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "payroll") {

            showMobileModule("payroll");

        } else if (button.dataset.guide === "download-payslip") {

            showMobileDownloadPayslipGuide();

        }

        closeMobileSidebar();

    });

});

/* ==============================
   Claims Submenu Navigation
============================== */

document.querySelectorAll(
    '#claimsSubmenu [data-overview], #claimsSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "claims") {

            showMobileModule("claims");

        } else if (button.dataset.guide === "apply-reimbursement") {

            showMobileApplyClaimGuide();

        }

        closeMobileSidebar();

    });

});


/* ==============================
   Performance Submenu Navigation
============================== */

document.querySelectorAll(
    '#performanceSubmenu [data-overview], #performanceSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "performance") {

            showMobileModule("performance");

        } else if (button.dataset.guide === "evaluate-goal") {

            showMobileSelfEvaluationGuide();

        } else if (button.dataset.guide === "review-submit-goal") {

            showMobileReviewSubmitGoalGuide();

        }else if (button.dataset.guide === "edit-evaluation") {

            showMobileEditEvaluationGuide();

        }

        closeMobileSidebar();

    });

});


/* ==============================
   Evaluations Submenu Navigation
============================== */

document.querySelectorAll(
    '#evaluationsSubmenu [data-overview], #evaluationsSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "evaluations") {

            showMobileModule("evaluations");

        } else if (button.dataset.guide === "evaluate-goal") {

            showMobileSelfEvaluationGuide(true);

        } else if (button.dataset.guide === "review-submit-goal") {

            showMobileReviewSubmitGoalGuide(true);

        }

        closeMobileSidebar();

    });

});

/* ==============================
   My Teams Navigation
============================== */

document.querySelectorAll(
    '#teamsSubmenu [data-overview], #teamsSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "teams") {

            showMobileModule("teams");

        } else if (button.dataset.guide === "approve-leave") {

            showMobileLeaveApprovalGuide();

        } else if (button.dataset.guide === "approve-wfh") {

            showMobileWFHApprovalGuide();

        } else if (button.dataset.guide === "approve-claim") {

            showMobileClaimApprovalGuide();

        } else if (button.dataset.guide === "setup-goals") {

             showMobileGoalSetupGuide();
        }     

        closeMobileSidebar();

    });

});




/* ==============================
   Settings Submenu Navigation
============================== */

document.querySelectorAll(
    '#settingsSubmenu [data-overview], #settingsSubmenu [data-guide]'
).forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.overview === "settings") {

            showMobileModule("settings");

        } else if (button.dataset.guide === "change-password") {

            showMobileChangePasswordGuide();

        } else if (button.dataset.guide === "company-videos") {

            showMobileCompanyVideosGuide();

        } else if (button.dataset.guide === "phone-notifications") {

            showMobilePhoneNotificationsGuide();

        } else if (button.dataset.guide === "live-updates") {

            showMobileLiveUpdatesGuide();

        } else if (button.dataset.guide === "manage-notifications") {

            showMobileManageNotificationsGuide();

        }else if (button.dataset.guide === "company-videos") {

            showMobileCompanyVideosGuide();

        }else if (button.dataset.guide === "phone-notifications") {

            showMobilePhoneNotificationsGuide();
            
        }

        closeMobileSidebar();

    });

});


/* ==============================
   Guide Item Active Highlight
============================== */

document.querySelectorAll(
    ".mobile-sidebar-menu [data-guide]"
).forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active state from all sidebar items
        document.querySelectorAll(
            ".mobile-sidebar-menu [data-overview], " +
            ".mobile-sidebar-menu [data-guide]"
        ).forEach(function(item) {

            item.classList.remove("active");
            item.removeAttribute("aria-current");

        });


        // Highlight the selected guide
        button.classList.add("active");
        button.setAttribute("aria-current", "page");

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


/* ==============================
   11. Load Default Overview
============================== */

// Load Leave Overview when the page opens

showMobileModule("leaves");
