
// ==============================
// Payroll Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);


// ==============================
// Show Payroll Content
// ==============================
function showContent(moduleName) {

    if (moduleName === "assignment") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Assignment</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>


            <!-- About Payroll Assignment -->
            <section class="module-intro">

                <h3>About Payroll Assignment</h3>

                <p>
                    The Payroll Assignment section allows users to assign
                    and manage payroll configurations for employees
                    within the branch.
                </p>

                <p>
                    Users can manage earnings, deductions, statutory
                    contributions, taxes, overtime, no-pay, attendance
                    penalties, and payroll currencies.
                </p>

                <p>
                    Select the relevant configuration tab to view or
                    update employee payroll assignments and commit
                    the changes when ready.
                </p>

            </section>


            <!-- Payroll Assignment Configurations -->
            <section class="payroll-actions">

                <h3>What can you do here?</h3>

                <div class="payroll-action-grid">

                    <!-- Earnings Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="earnings-configuration"
                        >
                            Earnings Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Assign and manage employee earnings,
                            including salaries and allowances.
                        </div>

                    </div>


                    <!-- Deductions Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="deductions-configuration"
                        >
                            Deductions Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Assign and manage employee payroll deductions.
                        </div>

                    </div>


                    <!-- No-Pay Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="no-pay-configuration"
                        >
                            No-Pay Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage employee no-pay configurations.
                        </div>

                    </div>


                    <!-- Statutory Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="statutory-configuration"
                        >
                            Statutory Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage statutory contribution assignments
                            for employees.
                        </div>

                    </div>


                    <!-- Overtime Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="overtime-configuration"
                        >
                            Overtime Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage employee overtime configurations.
                        </div>

                    </div>


                    <!-- Early Leave Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="early-leave-configuration"
                        >
                            Early Leave Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage payroll penalties related to
                            employees leaving work early.
                        </div>

                    </div>


                    <!-- Special Earning Tax Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="special-earning-tax-configuration"
                        >
                            Special Earning Tax Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage tax configurations for special earnings.
                        </div>

                    </div>


                    <!-- Monthly Tax Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="monthly-tax-configuration"
                        >
                            Monthly Tax Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage employee monthly tax assignments.
                        </div>

                    </div>


                    <!-- Delay Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="delay-configuration"
                        >
                            Delay Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage payroll penalties related to
                            late employee arrivals.
                        </div>

                    </div>


                    <!-- Currency Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="currency-configuration"
                        >
                            Currency Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage payroll currency assignments
                            for employees.
                        </div>

                    </div>

                </div>

            </section>


           
        `;

    } else if (moduleName === "payroll-run") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Payroll Run</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>
        `;

    } else if (moduleName === "reimbursements") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Reimbursements</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>
        `;

    }

}


// ==============================
// Earnings Configuration Guide
// ==============================
function showEarningsConfigurationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>Earnings Configuration</h2>

                <p>
                    Learn how to assign and manage
                    employee earnings in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-assignment"
            >
                ← Back
            </button>

        </div>


        <!-- About Earnings Configuration -->
        <section class="module-intro">

            <h3>About Earnings Configuration</h3>

            <p>
                The Earnings Configuration section allows users
                to assign and manage employee earnings,
                such as basic salaries, allowances,
                and other earning components.
            </p>

            <p>
                Users can manage earnings for individual
                employees or make bulk updates.
            </p>

        </section>


        <!-- Before You Begin -->
        <section
            class="payroll-notice"
            id="earnings-configuration-notice"
        >

            <h3>
                <span class="payroll-notice-icon">⚠</span>
                Before You Begin
            </h3>

            <p>
                The required earning types must first be
                created before they can be assigned
                to employees.This should be created under 
                Settings > Payroll Configuration > Earning Types.
            </p>

            <p class="inline-guide-text">

                <strong>
                    If you need help creating earning types,
                    use this guide:
                </strong>

                <a
                    href="/settings/settings.html?module=payroll&amp;guide=earning-types"
                    class="inline-guide-link reference-guide-link"
                >
                    Earning Types Guide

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

        </section>


        <!-- Earnings Configuration Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The Earnings Configuration tab displays
                employees and their available earning types
                in a table.
            </p>

            <p>
                Each row represents an employee, while
                the columns represent earning types
                such as Basic Salary and Travel Allowance.
            </p>

            <p>
                Users can search and filter employees
                by department, designation, status,
                and currency.
            </p>

            <p>
                Click the relevant cell to assign or
                edit an earning and commit the changes
                when ready.
            </p>

            <p>
                Users can also download and upload
                Excel files to perform bulk updates.
            </p>

            <img
                src="/payroll-images/earnings-overview-01.png"
                alt="Payroll Earnings Configuration overview"
            >

        </section>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <h3>Step-by-Step Guide</h3>

            <!-- Earnings configuration steps will be added here -->

        </section>
    `;

}


// ==============================
// Sidebar Navigation
// ==============================
menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Do not reload the current tab
        if (
            link.classList.contains("active") &&
            !contentArea.querySelector(".guide-header")
        ) {
            return;
        }

        const moduleName = link.dataset.module;

        // Start animation
        contentArea.classList.add("page-change");

        setTimeout(function() {

            // Remove previous active state
            menuLinks.forEach(function(item) {

                item.classList.remove("active");

            });

            // Highlight selected tab
            link.classList.add("active");

            // Load selected content
            showContent(moduleName);

            // Reset scroll position
            contentArea.scrollTop = 0;

            // Finish animation
            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    contentArea.classList.remove("page-change");

                });

            });

        }, 200);

    });

});


// ==============================
// Payroll Guide Navigation
// ==============================
contentArea.addEventListener("click", function(event) {

    // ------------------------------
    // Reference Guide Navigation
    // ------------------------------
    const referenceLink = event.target.closest(
        ".reference-guide-link"
    );

    if (referenceLink) {

        event.preventDefault();

        const returnUrl = new URL(window.location.href);

        returnUrl.searchParams.set(
            "module",
            "assignment"
        );

        returnUrl.searchParams.set(
            "guide",
            "earnings-configuration"
        );

        returnUrl.hash = "earnings-configuration-notice";

        sessionStorage.setItem(
            "vauraGuideReturn",
            returnUrl.href
        );

        const destinationUrl = new URL(referenceLink.href);

        destinationUrl.searchParams.set(
            "reference",
            "true"
        );

        document.body.classList.add("page-exit");

        setTimeout(function() {

            window.location.href = destinationUrl.href;

        }, 250);

        return;

    }


    // ------------------------------
    // Guide Buttons
    // ------------------------------
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        const guideName = guideButton.dataset.guide;

        if (
            guideName !== "earnings-configuration" &&
            guideName !== "back-to-assignment"
        ) {
            return;
        }

        contentArea.classList.add("page-change");

        setTimeout(function() {

            if (guideName === "earnings-configuration") {

                showEarningsConfigurationGuide();

            } else if (guideName === "back-to-assignment") {

                showContent("assignment");

                // Clear previous reference location
                const currentUrl = new URL(window.location.href);

                currentUrl.searchParams.delete("guide");

                currentUrl.hash = "";

                window.history.replaceState(
                    null,
                    "",
                    currentUrl.href
                );

            }

            contentArea.scrollTop = 0;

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
    const nextButton = event.target.closest(".next-step");

    if (nextButton) {

        const currentStep = nextButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);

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
    const prevButton = event.target.closest(".prev-step");

    if (prevButton) {

        const currentStep = prevButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);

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
// Default Page or Return Location
// ==============================
const payrollUrlParams = new URLSearchParams(
    window.location.search
);

if (
    payrollUrlParams.get("guide") ===
    "earnings-configuration"
) {

    showEarningsConfigurationGuide();

    if (
        window.location.hash ===
        "#earnings-configuration-notice"
    ) {

        setTimeout(function() {

            const notice = document.getElementById(
                "earnings-configuration-notice"
            );

            if (notice) {

                notice.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }, 150);

    }

} else {

    showContent("assignment");

}
