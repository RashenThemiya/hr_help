
/* =====================================================
   VAURA SELF PORTAL - DESKTOP VIEW
   This file controls the Desktop Self Portal pages.
   Mobile View uses separate JavaScript files.
===================================================== */


/* =====================================================
   1. DESKTOP VIEW - MODULE MENU NAVIGATION
   Controls the module menu button and sidebar visibility.
===================================================== */

const mobileMenuButton = document.querySelector(".mobile-menu-button");
const selfPortalMenu = document.querySelector(".self-portal-menu");

if (mobileMenuButton && selfPortalMenu) {

    mobileMenuButton.addEventListener("click", function() {

        const isOpen = selfPortalMenu.classList.toggle("show");

        mobileMenuButton.setAttribute("aria-expanded", isOpen);

    });

}


/* =====================================================
   2. DESKTOP VIEW - HEADER BUTTONS
   Adds Mobile View and Back to Welcome Page buttons.
===================================================== */

const portalHeader = document.querySelector(".self-portal-header");

if (portalHeader && !portalHeader.querySelector(".portal-header-actions")) {

    portalHeader.insertAdjacentHTML("beforeend", `
        <div class="portal-header-actions">

            <div class="portal-view-switcher">
                <a href="../../mobile/index.html" class="portal-switch-button">
                    📱 Mobile View
                </a>
            </div>

            <a href="../../index.html"
               class="module-home-back portal-welcome-back">
                ← Back to Welcome Page
            </a>

        </div>
    `);

}


/* =====================================================
   3. DESKTOP VIEW - SIDEBAR HEADING
   Adds the Self Portal Modules heading.
===================================================== */

const selfPortalSidebar = document.querySelector(".self-portal-sidebar");

if (
    selfPortalSidebar &&
    !selfPortalSidebar.querySelector(".sidebar-heading")
) {

    selfPortalSidebar.insertAdjacentHTML(
        "afterbegin",
        `<h2 class="sidebar-heading">Self Portal Modules</h2>`
    );

}


/* =====================================================
   4. DESKTOP VIEW - SHARED EXPANDABLE SIDEBAR
   Creates expandable module groups and submenu links.
===================================================== */

function createPortalSidebarGroup(modulePath, moduleTitle, overviewGuide, guides) {

    const moduleLink = document.querySelector(
        `.self-portal-menu a[href="${modulePath}"]`
    );

    if (!moduleLink) return;

    moduleLink.textContent = moduleTitle;

    const isActive = moduleLink.pathname === window.location.pathname;

    const group = document.createElement("div");

    group.className = "portal-sidebar-group";

    if (isActive) {
        group.classList.add("is-active");
    }

    moduleLink.before(group);

    const row = document.createElement("div");

    row.className = "portal-sidebar-row";

    group.appendChild(row);

    row.appendChild(moduleLink);

    moduleLink.dataset.portalGuide = overviewGuide;

    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.className = "portal-sidebar-toggle";
    toggle.textContent = isActive ? "⌃" : "⌄";

    toggle.setAttribute("aria-label", "Toggle " + moduleTitle + " guides");
    toggle.setAttribute("aria-expanded", isActive);

    row.appendChild(toggle);

    const options = document.createElement("div");

    options.className = "portal-sidebar-options";
    options.hidden = !isActive;

    group.appendChild(options);

    guides.forEach(function(guide) {

        const guideLink = document.createElement("a");

        const guideUrl = new URL(moduleLink.href);

        if (guide.id !== overviewGuide) {
            guideUrl.searchParams.set("guide", guide.id);
        }

        guideLink.href = guideUrl.href;
        guideLink.className = "portal-sidebar-guide";
        guideLink.dataset.portalGuide = guide.id;
        guideLink.textContent = guide.title;

        options.appendChild(guideLink);

    });

    toggle.addEventListener("click", function() {

        const isOpen = !options.hidden;

        options.hidden = isOpen;

        toggle.textContent = isOpen ? "⌄" : "⌃";

        toggle.setAttribute("aria-expanded", !isOpen);

    });

}


/* =====================================================
   5. DESKTOP VIEW - OPEN SELECTED SIDEBAR GUIDE
   Opens existing guide functions in the current module.
===================================================== */


function openPortalSidebarGuide(guideName) {

    // LEAVES

    if (
        guideName === "back-to-leaves" &&
        typeof showLeaves === "function"
    ) {

        showLeaves();

    } else if (
        guideName === "apply-leave" &&
        typeof showApplyLeaveGuide === "function"
    ) {

        showApplyLeaveGuide();

    } else if (
        guideName === "withdraw-leave" &&
        typeof showWithdrawLeaveGuide === "function"
    ) {

        showWithdrawLeaveGuide();


    // WORK FROM HOME

    } else if (
        guideName === "back-to-wfh" &&
        typeof showWFH === "function"
    ) {

        showWFH();

    } else if (
        guideName === "apply-wfh" &&
        typeof showApplyWFHGuide === "function"
    ) {

        showApplyWFHGuide();


    // CLAIMS / REIMBURSEMENTS

    } else if (
        guideName === "back-to-reimbursements" &&
        typeof showReimbursements === "function"
    ) {

        showReimbursements();

    } else if (
        guideName === "apply-reimbursement" &&
        typeof showApplyReimbursementGuide === "function"
    ) {

        showApplyReimbursementGuide();


    // PAYROLL

    } else if (
    guideName === "payroll-overview" &&
    typeof showPayrollOverview === "function"
    ) {

        showPayrollOverview();

    } else if (
        guideName === "download-payslip" &&
        typeof showDownloadPayslipGuide === "function"
    ) {

        showDownloadPayslipGuide();   

    // MY TEAMS

    } else if (
        guideName === "back-to-teams" &&
        typeof showTeamRole === "function"
    ) {

        showTeamRole("employee");
        showTeamTab("members");

    } else if (
        guideName === "approve-reject-leave" &&
        typeof showApproveRejectLeaveGuide === "function"
    ) {

        showApproveRejectLeaveGuide();    
    
    } else if (
        guideName === "approve-wfh" &&
        typeof showApproveRejectWFHGuide === "function"
    ) {

        showApproveRejectWFHGuide();    
    
    } else if (
        guideName === "approve-claim" &&
        typeof showApproveRejectReimbursementGuide === "function"
    ) {

        showApproveRejectReimbursementGuide();    

    // PERFORMANCE

    } else if (
        guideName === "my-performance" &&
        typeof showMyPerformanceOverview === "function"
    ) {

        showMyPerformanceOverview();

    } else if (
        guideName === "evaluations" &&
        typeof showEvaluationsOverview === "function"
    ) {

        showEvaluationsOverview();

         // SETTINGS

    } else if (
        guideName === "change-password" &&
        typeof showChangePasswordGuide === "function"
    ) {

        showChangePasswordGuide();
    
        // COMPANY VIDEOS

    } else if (
        guideName === "company-videos" &&
        typeof showCompanyVideosGuide === "function"
    ) {

        showCompanyVideosGuide();    

    } else {

        return false;

    }

    highlightPortalSidebarGuide(guideName);

    return true;

}



/* =====================================================
   6. DESKTOP VIEW - HIGHLIGHT SELECTED GUIDE
   Highlights the selected sidebar submenu item.
===================================================== */

function highlightPortalSidebarGuide(guideName) {

    const guideLinks = document.querySelectorAll(
        ".portal-sidebar-guide"
    );

    guideLinks.forEach(function(link) {

        const isSelected =
            link.pathname === window.location.pathname &&
            link.dataset.portalGuide === guideName;

        link.classList.toggle("selected", isSelected);

        if (isSelected) {

            link.setAttribute("aria-current", "true");

            const group = link.closest(".portal-sidebar-group");

            const options = group.querySelector(".portal-sidebar-options");

            const toggle = group.querySelector(".portal-sidebar-toggle");

            options.hidden = false;

            toggle.textContent = "⌃";

            toggle.setAttribute("aria-expanded", "true");

            window.history.replaceState(null, "", link.href);

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


/* =====================================================
   7. DESKTOP VIEW - INITIALIZE SIDEBAR MODULES
   Adds Overview and How To submenu items to each module.
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const portalGuideMenu = document.querySelector(".self-portal-menu");

    if (!portalGuideMenu) return;


    /* ---------------------------------
       MODULE 1 - LEAVES
    --------------------------------- */

    createPortalSidebarGroup(
        "../leaves/leaves.html",
        "Leaves",
        "back-to-leaves",
        [
            {
                id: "back-to-leaves",
                title: "Overview"
            },
            {
                id: "apply-leave",
                title: "How to Apply for Leave"
            },
            {
                id: "withdraw-leave",
                title: "How to Withdraw Leave"
            }
        ]
    );


    /* ---------------------------------
       MODULE 2 - WORK FROM HOME
    --------------------------------- */

    createPortalSidebarGroup(
        "../wfh/wfh.html",
        "Work From Home",
        "back-to-wfh",
        [
            {
                id: "back-to-wfh",
                title: "Overview"
            },
            {
                id: "apply-wfh",
                title: "How to Apply for WFH"
            }
        ]
    );


    /* ---------------------------------
       MODULE 3 - PAYROLL
    --------------------------------- */

    createPortalSidebarGroup(
        "../payroll/payroll.html",
        "Payroll",
        "payroll-overview",
        [
            {
                id: "payroll-overview",
                title: "Overview"
            },
            {
                id: "download-payslip",
                title: "How to Download Payslip"
            }
        ]
    );


    /* ---------------------------------
       MODULE 4 - CLAIMS
    --------------------------------- */

    createPortalSidebarGroup(
        "../reimbursements/reimbursements.html",
        "Claims (Reimbursement)",
        "back-to-reimbursements",
        [
            {
                id: "back-to-reimbursements",
                title: "Overview"
            },
            {
                id: "apply-reimbursement",
                title: "How to Apply for a Reimbursement"
            }
        ]
    );


    /* ---------------------------------
       MODULE 5 - PERFORMANCE
    --------------------------------- */

    createPortalSidebarGroup(
        "../performance/performance.html",
        "Performance",
        "my-performance",
        [
            {
                id: "my-performance",
                title: "My Performance"
            },
            {
                id: "evaluations",
                title: "Evaluations"
            }
        ]
    );


    /* ---------------------------------
       MODULE 6 - MY TEAMS
    --------------------------------- */

    createPortalSidebarGroup(
        "../teams/teams.html",
        "My Teams",
        "teams-overview",
        [
            {
                id: "teams-overview",
                title: "Overview"
            },
            {
                id: "approve-reject-leave",
                title: "How to Approve or Reject a Leave Request"
            },
            {
                id: "approve-wfh",
                title: "How to Approve or Reject a WFH Request"
            },
            {
                id: "approve-claim",
                title: "How to Approve or Reject a Reimbursement Request (Claims)"
            },
            {
                id: "setup-goals",
                title: "How to Set Up Goals"
            }
        ]
    );


    /* ---------------------------------
       MODULE 7 - SETTINGS
    --------------------------------- */

    createPortalSidebarGroup(
        "../settings/settings.html",
        "Settings",
        "settings-overview",
        [
            {
                id: "settings-overview",
                title: "Overview"
            },
            {
                id: "change-password",
                title: "How to Change Password"
            },
            {
                id: "company-videos",
                title: "How to View Company Videos and Show Them on Home"
            },
            {
                id: "phone-notifications",
                title: "How to configure and enable push notifications."
            }
        ]
    );


    /* =====================================================
       8. DESKTOP VIEW - SIDEBAR GUIDE NAVIGATION
       Handles clicks on sidebar submenu links.
    ===================================================== */

    portalGuideMenu.addEventListener("click", function(event) {

        const guideLink = event.target.closest("a[data-portal-guide]");

        if (!guideLink) return;

        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.metaKey
        ) {
            return;
        }

        if (guideLink.pathname === window.location.pathname) {

            const opened = openPortalSidebarGuide(
                guideLink.dataset.portalGuide
            );

            if (opened) {
                event.preventDefault();
            }

        }

    });


    /* =====================================================
       9. DESKTOP VIEW - RESTORE GUIDE FROM URL
       Opens a requested guide when navigating between modules.
    ===================================================== */

    const portalUrlParams = new URLSearchParams(window.location.search);

    const requestedGuide = portalUrlParams.get("guide");

    if (requestedGuide) {

        const opened = openPortalSidebarGuide(requestedGuide);

        if (!opened) {
            highlightPortalSidebarGuide(requestedGuide);
        }

    } else {

        const activeGroup = portalGuideMenu.querySelector(
            ".portal-sidebar-group.is-active"
        );

        if (activeGroup) {

            const overviewLink = activeGroup.querySelector(
                ".portal-sidebar-guide"
            );

            if (overviewLink) {

                highlightPortalSidebarGuide(
                    overviewLink.dataset.portalGuide
                );

            }

        }

    }


    /* =====================================================
       10. DESKTOP VIEW - SYNCHRONIZE MAIN CONTENT BUTTONS
       Updates sidebar selection when a guide is opened
       from the main content area.
    ===================================================== */

    document.addEventListener("click", function(event) {

        const guideButton = event.target.closest(
            ".self-portal-content [data-guide]"
        );

        if (!guideButton) return;

        highlightPortalSidebarGuide(
            guideButton.dataset.guide
        );

    }, true);

});


/* =====================================================
   11. DESKTOP VIEW - PRESERVE SIDEBAR SCROLL POSITION
   Remembers the sidebar scroll position between pages.
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const sidebarMenu = document.querySelector(".self-portal-menu");

    if (!sidebarMenu) return;

    const savedPosition = sessionStorage.getItem(
        "selfPortalSidebarScroll"
    );

    if (savedPosition !== null) {

        sidebarMenu.scrollTop = Number(savedPosition);

    }

    const activeModule = sidebarMenu.querySelector(
        ".portal-sidebar-guide.selected, a.active"
    );

    if (activeModule && sidebarMenu.clientHeight > 0) {

        const menuRect = sidebarMenu.getBoundingClientRect();

        const activeRect = activeModule.getBoundingClientRect();

        if (activeRect.top < menuRect.top) {

            sidebarMenu.scrollTop -= menuRect.top - activeRect.top;

        } else if (activeRect.bottom > menuRect.bottom) {

            sidebarMenu.scrollTop += activeRect.bottom - menuRect.bottom;

        }

    }

    window.addEventListener("pagehide", function() {

        sessionStorage.setItem(
            "selfPortalSidebarScroll",
            sidebarMenu.scrollTop
        );

    });

});
