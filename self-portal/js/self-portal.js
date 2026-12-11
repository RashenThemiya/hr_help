/* ==============================
   Mobile Menu Navigation
============================== */

const mobileMenuButton = document.querySelector(
    ".mobile-menu-button"
);

const selfPortalMenu = document.querySelector(
    ".self-portal-menu"
);

if (mobileMenuButton && selfPortalMenu) {

    mobileMenuButton.addEventListener("click", function() {

        const isOpen = selfPortalMenu.classList.toggle("show");

        mobileMenuButton.setAttribute("aria-expanded", isOpen);

    });

}

/* ==============================
   Active Module Navigation
============================== */

const selfPortalLinks = document.querySelectorAll(
    ".self-portal-menu a"
);

selfPortalLinks.forEach(function(link) {

    const isActive =
        link.pathname === window.location.pathname;

    link.classList.toggle("active", isActive);

    if (isActive) {

        link.setAttribute("aria-current", "page");

        document.title =
            link.textContent.trim() +
            " | VAura Self Portal Help Center";

    } else {

        link.removeAttribute("aria-current");

    }

});


/* ==============================
   Self Portal Header Buttons
============================== */

const portalHeader = document.querySelector(
    ".self-portal-header"
);

if (portalHeader) {

    portalHeader.insertAdjacentHTML(
        "beforeend",
        `
            <div class="portal-header-actions">

                <!-- View Selection Buttons -->
                <div class="portal-view-switcher">

                    <button
                        type="button"
                        class="portal-switch-button"
                        title="Mobile Guide - Coming Soon"
                        aria-label="Mobile View - Coming Soon"
                        disabled
                    >
                        📱 Mobile View
                    </button>

                    <span
                        class="portal-switch-button active"
                        aria-current="true"
                    >
                        🖥️ Desktop View
                    </span>

                </div>


                <!-- Back to Welcome Page -->
                <a
                    href="../../index.html"
                    class="module-home-back portal-welcome-back"
                >
                    ← Back to Welcome Page
                </a>

            </div>
        `
    );

}


/* ==============================
   Self Portal Sidebar Heading
============================== */

const selfPortalSidebar = document.querySelector(
    ".self-portal-sidebar"
);

if (
    selfPortalSidebar &&
    !selfPortalSidebar.querySelector(".sidebar-heading")
) {

    selfPortalSidebar.insertAdjacentHTML(
        "afterbegin",
        `<h2 class="sidebar-heading">Self Portal Modules</h2>`
    );

}

/* ==============================
   Shared Expandable Sidebar
============================== */

function createPortalSidebarGroup(
    modulePath,
    overviewGuide,
    guides
) {

    const moduleLink = document.querySelector(
        `.self-portal-menu a[href="${modulePath}"]`
    );

    if (!moduleLink) return;

    const isActive =
        moduleLink.pathname === window.location.pathname;


    // Create Module Group
    const group = document.createElement("div");

    group.className = "portal-sidebar-group";

    if (isActive) {
        group.classList.add("is-active");
    }

    moduleLink.before(group);


    // Create Module Heading Row
    const row = document.createElement("div");

    row.className = "portal-sidebar-row";

    group.appendChild(row);

    row.appendChild(moduleLink);

    moduleLink.dataset.portalGuide = overviewGuide;


    // Create Expand / Collapse Button
    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.className = "portal-sidebar-toggle";

    toggle.textContent = isActive ? "⌃" : "⌄";

    toggle.setAttribute(
        "aria-label",
        "Toggle " + moduleLink.textContent.trim() + " guides"
    );

    toggle.setAttribute("aria-expanded", isActive);

    row.appendChild(toggle);


    // Create Guide Options
    const options = document.createElement("div");

    options.className = "portal-sidebar-options";

    options.hidden = !isActive;

    group.appendChild(options);


    // Add Overview and Guide Links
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


    // Expand or Collapse
    toggle.addEventListener("click", function() {

        const isOpen = !options.hidden;

        options.hidden = isOpen;

        toggle.textContent = isOpen ? "⌄" : "⌃";

        toggle.setAttribute("aria-expanded", !isOpen);

    });

}


/* ==============================
   Open Selected Sidebar Guide
============================== */

function openPortalSidebarGuide(guideName) {

    // My Leaves
    if (
        guideName === "back-to-leaves" &&
        typeof showLeaves === "function"
    ) {

        showLeaves();

    // Performance
    if (
        guideName === "my-performance" &&
        typeof showMyPerformanceOverview === "function"
    ) {

        showMyPerformanceOverview();

        highlightPortalSidebarGuide(guideName);

        return true;

    }

    if (
        guideName === "evaluations" &&
        typeof showEvaluationsOverview === "function"
    ) {

        showEvaluationsOverview();

        highlightPortalSidebarGuide(guideName);

        return true;

    }    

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


    // My WFH Requests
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


    // My Reimbursements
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

    } else {

        return false;

    }

    highlightPortalSidebarGuide(guideName);

    return true;

}


/* ==============================
   Highlight Selected Guide
============================== */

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

            const group = link.closest(
                ".portal-sidebar-group"
            );

            const options = group.querySelector(
                ".portal-sidebar-options"
            );

            const toggle = group.querySelector(
                ".portal-sidebar-toggle"
            );

            options.hidden = false;

            toggle.textContent = "⌃";

            toggle.setAttribute("aria-expanded", "true");

            window.history.replaceState(
                null,
                "",
                link.href
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


/* ==============================
   Initialize Sidebar Guides
============================== */

document.addEventListener("DOMContentLoaded", function() {

    const portalGuideMenu = document.querySelector(
        ".self-portal-menu"
    );

    if (!portalGuideMenu) return;


    // My Leaves
    createPortalSidebarGroup(
        "../leaves/leaves.html",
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


    // My WFH Requests
    createPortalSidebarGroup(
        "../wfh/wfh.html",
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


    // My Reimbursements
    createPortalSidebarGroup(
        "../reimbursements/reimbursements.html",
        "back-to-reimbursements",
        [
            {
                id: "back-to-reimbursements",
                title: "Overview"
            },
            {
                id: "apply-reimbursement",
                title: "How to Apply for Reimbursement"
            }
        ]
    );

    // Performance
    createPortalSidebarGroup(
        "../performance/performance.html",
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


    // Sidebar Guide Navigation
    portalGuideMenu.addEventListener("click", function(event) {

        const guideLink = event.target.closest(
            "a[data-portal-guide]"
        );

        if (!guideLink) return;

        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.metaKey
        ) {
            return;
        }

        // Open guides without reloading the current module
        if (
            guideLink.pathname === window.location.pathname
        ) {

            const opened = openPortalSidebarGuide(
                guideLink.dataset.portalGuide
            );

            if (opened) {
                event.preventDefault();
            }

        }

    });


    // Restore Guide When Opening from Another Module
    const portalUrlParams = new URLSearchParams(
        window.location.search
    );

    const requestedGuide = portalUrlParams.get("guide");

    if (requestedGuide) {

        openPortalSidebarGuide(requestedGuide);

    } else {

        const overviewLink = portalGuideMenu.querySelector(
            ".portal-sidebar-group.is-active .portal-sidebar-guide"
        );

        if (overviewLink) {

            highlightPortalSidebarGuide(
                overviewLink.dataset.portalGuide
            );

        }

    }


    // Synchronize Main Content Guide Buttons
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

/* ==============================
   Preserve Sidebar Scroll Position
============================== */

document.addEventListener("DOMContentLoaded", function() {

    const sidebarMenu = document.querySelector(
        ".self-portal-menu"
    );

    if (!sidebarMenu) return;


    // Restore previous scroll position
    const savedPosition = sessionStorage.getItem(
        "selfPortalSidebarScroll"
    );

    if (savedPosition !== null) {

        sidebarMenu.scrollTop = Number(savedPosition);

    }


    // Keep the selected module visible
    const activeModule = sidebarMenu.querySelector(
        ".portal-sidebar-guide.selected, a.active"
    );

    if (activeModule && sidebarMenu.clientHeight > 0) {

        const menuRect = sidebarMenu.getBoundingClientRect();
        const activeRect = activeModule.getBoundingClientRect();

        if (activeRect.top < menuRect.top) {

            sidebarMenu.scrollTop -=
                menuRect.top - activeRect.top;

        } else if (activeRect.bottom > menuRect.bottom) {

            sidebarMenu.scrollTop +=
                activeRect.bottom - menuRect.bottom;

        }

    }


    // Save scroll position before leaving the page
    window.addEventListener("pagehide", function() {

        sessionStorage.setItem(
            "selfPortalSidebarScroll",
            sidebarMenu.scrollTop
        );

    });

});