
// ==============================
// Departments Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);


// ==============================
// Show Departments Main Content
// ==============================
function showDepartments() {

    contentArea.innerHTML = `
        <div class="module-main-heading">

            <h2>Departments</h2>

            <a href="../index.html#modules" class="module-home-back">
                ← Back to Home
            </a>

        </div>

        <section class="module-intro">

            <h3>About the Departments Module</h3>

            <p>
                The Departments module allows users to add
                departments, view department information,
                and review their members.
            </p>

        </section>


        <!-- Departments Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                Select a department to view its details,
                including active members, employees,
                managers, and past members.
            </p>

            <p>
                You can switch between Active Members
                and Past Members, and use the search
                and filter options to find specific members.
                Highlighted rows identify department managers.
            </p>

            <img
                src="../../images/departments-overview-01.png"
                alt="Departments overview and member information"
            >

        </section>


        <!-- What Can You Do Here -->
        <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>

                <li>

                    <button
                        class="guide-link"
                        data-guide="add-department"
                    >
                        How to Add a Department
                    </button>

                </li>

            </ul>

        </section>
    `;

}


// ==============================
// Add Department Guide
// ==============================

function showAddDepartmentGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Department</h2>

                <p>
                    Follow these steps to add
                    a new department in VAura.
                </p>
            </div>

            <button
                class="back-button"
                data-guide="back-to-departments"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Add Department Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        Open the Departments module
                        and click the Add Department button
                        in the top-right corner.
                    </p>

                    <img
                        src="../../images/departments-add-01.png"
                        alt="Open the Add Department form"
                    >

                    <div class="step-navigation first-step-nav">

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details
                class="guide-step"
                id="departments-add-step-2"
            >

                <summary>
                    <span class="step-number">2</span>
                    <span>Create a Department in Settings</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking the Add Department button,
                        you will be redirected to the Department
                        section in Settings.
                    </p>

                    <p>
                        Here, you can create a new department.
                        Once saved successfully, the new department
                        will appear in the main Departments module.
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            For step-by-step instructions on creating
                            a department, use this guide:
                        </strong>

                        <a
                            href="../Settings/settings.html?module=departments&guide=add-department"
                            class="inline-guide-link reference-guide-link"
                        >
                            Department Guide

                            <span class="external-link-icon">

                                <svg viewBox="0 0 24 24" aria-hidden="true">

                                    <path d="M14 3h7v7"></path>

                                    <path d="M10 14L21 3"></path>

                                    <path
                                        d="M21 14v5a2 2 0 0 1-2 2H5
                                        a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"
                                    ></path>

                                </svg>

                            </span>

                        </a>

                    </p>

                    <img
                        src="../../images/departments-add-02.png"
                        alt="Create a department in Settings"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>

        </section>
    `;

}


// ==============================
// Guide Navigation
// ==============================
contentArea.addEventListener("click", function(event) {


    // Reference Guide Navigation
    const referenceLink = event.target.closest(
        ".reference-guide-link"
    );

    if (referenceLink) {

        event.preventDefault();

        const returnUrl = new URL(window.location.href);

        returnUrl.searchParams.set("guide", "add-department");

        returnUrl.searchParams.set("step", "departments-add-step-2");

        sessionStorage.setItem(
            "vauraGuideReturn",
            returnUrl.href
        );

        const destinationUrl = new URL(referenceLink.href);

        destinationUrl.searchParams.set("reference", "true");

        window.location.href = destinationUrl.href;

        return;
    }

    const guideButton = event.target.closest(
        "[data-guide]"
    );

    if (guideButton) {

        const guideName = guideButton.dataset.guide;

        // Start animation
        contentArea.classList.add("page-change");

        setTimeout(function() {

            if (guideName === "add-department") {

                showAddDepartmentGuide();

            } else if (
                guideName === "back-to-departments"
            ) {

                showDepartments();

            }

            contentArea.scrollTop = 0;

            // Finish animation
            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    contentArea.classList.remove(
                        "page-change"
                    );

                });

            });

        }, 200);

        return;
    }


    // ------------------------------
    // Next Step
    // ------------------------------
    const nextButton = event.target.closest(
        ".next-step"
    );

    if (nextButton) {

        const currentStep = nextButton.closest(
            ".guide-step"
        );

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(
            currentStep
        );

        if (currentIndex < allSteps.length - 1) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex + 1]
                .setAttribute("open", "");

            allSteps[currentIndex + 1]
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }

        return;
    }


    // ------------------------------
    // Previous Step
    // ------------------------------
    const prevButton = event.target.closest(
        ".prev-step"
    );

    if (prevButton) {

        const currentStep = prevButton.closest(
            ".guide-step"
        );

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(
            currentStep
        );

        if (currentIndex > 0) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex - 1]
                .setAttribute("open", "");

            allSteps[currentIndex - 1]
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }

    }

});


// ==============================
// Sidebar Navigation
// ==============================
menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        if (!contentArea.querySelector(".guide-header")) {
            return;
        }

        contentArea.classList.add("page-change");

        setTimeout(function() {

            showDepartments();

            contentArea.scrollTop = 0;

            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    contentArea.classList.remove(
                        "page-change"
                    );

                });

            });

        }, 200);

    });

});


// ==============================
// Default Page
// ==============================
const urlParams = new URLSearchParams(
    window.location.search
);

if (urlParams.get("guide") === "add-department") {

    showAddDepartmentGuide();

    const step = document.getElementById(
        urlParams.get("step")
    );

    if (step) {

        step.setAttribute("open", "");

        step.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

} else {

    showDepartments();

}
