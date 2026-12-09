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
   Back to Welcome Page Button
============================== */

const portalHeader = document.querySelector(
    ".self-portal-header"
);

if (portalHeader) {

    portalHeader.insertAdjacentHTML(
        "beforeend",
        `
            <a href="../../index.html"
               class="module-home-back portal-welcome-back">

                ← Back to Welcome Page

            </a>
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