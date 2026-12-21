
// ==============================
// Work From Home Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);



// ==============================
// Show Work From Home Content
// ==============================
function showWFH() {

    contentArea.innerHTML = `
        <div class="module-main-heading">

                <h2>Work From Home</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

         </div>

        <section class="module-intro">

            <h3>About the Work From Home Module</h3>

            <p>
                The Work From Home module allows users to manage
                work-from-home assignments and review employee
                work-from-home requests within the branch.
            </p>

            <p>
                Users can view request details, active WFH records,
                WFH history, and future WFH schedules, and can also
                assign, edit, or end work-from-home arrangements.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The WFH Management page provides a summary of
                employee work-from-home information within the branch.
            </p>

            <p>
                The summary cards display the total number of
                requests and items that require action.
            </p>

            <p>
                Users can switch between the Requests, Active WFH,
                History, and Future WFH tabs to view different
                work-from-home records.
            </p>

            <p>
                The search bar and filters help users quickly find
                employee WFH records by employee name, department,
                team, and date range.
            </p>

            <img
                src="/wfh-images/wfh-overview-01.png"
                alt="Overview of the WFH Management page"
            >

            <!-- Employee WFH Requests -->
            <div class="wfh-request-details">

                <h3>Employee WFH Requests</h3>

                <p>
                    The Requests tab displays work-from-home requests
                    submitted by employees. Users can review request
                    dates, reasons, approval progress, and current statuses.
                </p>

                <p>
                    <strong>
                        Note: For an employee's WFH request to appear here,
                        the employee must submit it through the Self Portal;
                        otherwise, the request will not be displayed.
                    </strong>
                </p>

                 <img
                    src="/wfh-images/wfh-overview-02.png"
                    alt="Employee work-from-home requests and approval options"
                >

                <!-- Understanding WFH Approvals -->
                <div id="wfh-approval-details">

                    <h3>Understanding WFH Approvals</h3>

                    <p>
                        The Status and Approvals columns allow users
                        to track the approval progress of each
                        employee's WFH request.
                    </p>

                    <p>
                        The HR Admin can approve or reject employee
                        WFH requests. Once approved, the request
                        status is updated accordingly.
                    </p>

                    <p>
                        If multiple approval levels are created and
                        assigned to employees, their WFH requests
                        will pass through each approval level,
                        step by step.
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating approval levels,
                            use this guide:
                        </strong>

                        <a
                            href="/settings/settings.html?module=approval-levels&amp;guide=add-approval-level"
                            class="inline-guide-link reference-guide-link"
                        >
                            Approval Level Guide

                            <span class="external-link-icon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M14 3h7v7"></path>
                                    <path d="M10 14L21 3"></path>
                                    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>
                                </svg>
                            </span>

                        </a>

                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help assigning approval levels
                            to employees, use this guide:
                        </strong>

                        <a
                            href="/employee-management/employee-management.html?module=teams"
                            class="inline-guide-link reference-guide-link"
                        >
                            Team Guide

                            <span class="external-link-icon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M14 3h7v7"></path>
                                    <path d="M10 14L21 3"></path>
                                    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>
                                </svg>
                            </span>

                        </a>

                    </p>

                </div>


                <img
                    src="/wfh-images/wfh-overview-03.png"
                    alt="Employee work-from-home  approval options"
                >

            </div>

        </section>


        <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>
                <li>
                    <button
                        class="guide-link"
                        data-guide="assign-wfh"
                    >
                        How to Assign WFH
                    </button>
                </li>

                <li>
                    <button
                        class="guide-link"
                        data-guide="edit-wfh"
                    >
                        How to Edit WFH
                    </button>
                </li>

                <li>
                    <button
                        class="guide-link"
                        data-guide="end-wfh"
                    >
                        How to End WFH
                    </button>
                </li>
            </ul>

        </section>
    `;
}


// ==============================
// Assign WFH Guide
// ==============================
function showAssignWFHGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Assign WFH</h2>

                <p>
                    Follow these steps to assign
                    work from home to employees in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-wfh"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details
                class="guide-step"
                id="assign-wfh-step-1"
            >

                <summary>
                    <span class="step-number">1</span>
                    <span>Select a Department and Team</span>
                </summary>

                <div class="step-details">

                    <p>
                        On the WFH Management page, click
                        the Assign WFH button in the top-right
                        corner to open the assignment form.
                    </p>

                    <p>
                        First, select the required Department
                        and Team from the available options.
                    </p>

                    <p>
                        <strong>
                            Departments and teams must first be
                            created in Settings before they
                            appear in these fields.
                        </strong>
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating a department,
                            use this guide:
                        </strong>

                        <a
                            href="/settings/settings.html?module=departments&amp;guide=add-department"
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


                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating a team,
                            use this guide:
                        </strong>

                        <a
                            href="/settings/settings.html?module=departments&amp;guide=create-teams"
                            class="inline-guide-link reference-guide-link"
                        >
                            Team Guide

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
                        src="/wfh-images/assign-wfh-01.png"
                        alt="Select a department and team for WFH assignment"
                    >

                    <div class="step-navigation first-step-nav">

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    <span>Select Employees</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the employees to whom you
                        want to assign work from home.
                    </p>

                    <p>
                        You can search for specific employees
                        or select them directly from the
                        available employee list.
                    </p>

                    <img
                        src="/wfh-images/assign-wfh-02.png"
                        alt="Select employees for WFH assignment"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    <span>Set the WFH Assignment Period</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the Start Date and End Date
                        to define the period during which
                        the WFH assignment will be valid.
                    </p>

                    

                    <img
                        src="/wfh-images/assign-wfh-03.png"
                        alt="Set the WFH assignment start and end dates"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    <span>Assign Work From Home</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        review the entered information
                        and click the Assign button.
                    </p>

                    <img
                        src="/wfh-images/assign-wfh-04.png"
                        alt="Complete and save the WFH assignment"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    <span>Review the WFH Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        After assigning WFH successfully,
                        assignments with a future start date
                        will appear in the Future WFH section.
                    </p>

                    <p>
                        The assignment information will
                        also be updated in the History section.
                    </p>

                    <p>
                        Once the assigned start date arrives,
                        the WFH assignment becomes active
                        and appears in the Active WFH section.
                    </p>

                    <img
                        src="/wfh-images/assign-wfh-05.png"
                        alt="Review the successfully assigned WFH records"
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
// Edit WFH Guide
// ==============================
function showEditWFHGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Edit WFH</h2>

                <p>
                    Follow these steps to edit existing
                    work-from-home assignments in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-wfh"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Edit WFH Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        On the WFH Management page, click
                        the Edit WFH button in the top-right
                        corner to open the form.
                    </p>

                    <p>
                        First, select the required Department
                        from the available options.
                    </p>

                    <img
                        src="/wfh-images/edit-wfh-01.png"
                        alt="Open the Edit WFH form and select a department"
                    >

                    <div class="step-navigation first-step-nav">

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    <span>Select WFH Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the employee WFH records
                        that you want to edit.
                        You can also use the search bar
                        to find specific records.
                    </p>

                    <p>
                        <strong>
                            Note: Only active WFH records
                            are displayed here. If there are
                            no active WFH records within the
                            selected department, no records
                            will appear in this list.
                        </strong>
                    </p>

                    <img
                        src="/wfh-images/edit-wfh-02.png"
                        alt="Select active WFH records to edit"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    <span>Update the WFH Assignment Period</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a New Start Date or New End Date
                        to update the employee's WFH assignment
                        period.
                    </p>

                    <p>
                        You must provide at least one of
                        these dates to update the selected
                        WFH records.
                    </p>

                    <img
                        src="/wfh-images/edit-wfh-03.png"
                        alt="Update the WFH start and end dates"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    <span>Save the WFH Changes</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Edit Records button to
                        save your changes.
                    </p>

                    <p>
                        The number displayed on the button
                        represents the total number of
                        selected WFH records.
                    </p>

                    <img
                        src="/wfh-images/edit-wfh-04.png"
                        alt="Save the updated WFH records"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    <span>Review the Updated WFH Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        After saving successfully, you can
                        review the updated WFH information
                        in the History section.
                    </p>

                    <p>
                        If the updated assignment has a
                        future start date, it will appear
                        in the Future WFH section and become
                        active once that date arrives.
                    </p>

                    <img
                        src="/wfh-images/edit-wfh-05.png"
                        alt="Review successfully updated WFH assignments"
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
// End WFH Guide
// ==============================
function showEndWFHGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to End WFH</h2>

                <p>
                    Follow these steps to end an employee's
                    existing work-from-home assignment in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-wfh"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the End WFH Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        On the WFH Management page, click
                        the End WFH button in the top-right
                        corner to open the form.
                    </p>

                    <p>
                        First, select the required Department
                        from the available options.
                    </p>

                    <img
                        src="/wfh-images/end-wfh-01.png"
                        alt="Open the End WFH form and select a department"
                    >

                    <div class="step-navigation first-step-nav">

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    <span>Select WFH Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the employee records whose
                        WFH assignments you want to end.
                    </p>

                    <p>
                        <strong>
                            Note: Only active WFH records are
                            displayed here. If there are no active
                            WFH records within the selected
                            department, no records will appear
                            in this list.
                        </strong>
                    </p>

                    <img
                        src="/wfh-images/end-wfh-02.png"
                        alt="Select active WFH records to end"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    <span>Enter the WFH End Date</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the required End Date to
                        specify when the selected employee's
                        WFH assignment should end.
                    </p>

                    <img
                        src="/wfh-images/end-wfh-03.png"
                        alt="Enter the WFH assignment end date"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    <span>End the WFH Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        review the entered information and
                        click the End 1 Record button.
                    </p>

                    <p>
                        The number displayed on the button
                        represents the total number of
                        selected WFH records.
                    </p>

                    <img
                        src="/wfh-images/end-wfh-04.png"
                        alt="Submit the request to end the WFH assignment"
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

       if (referenceLink.closest("#wfh-approval-details")) {

            returnUrl.searchParams.delete("guide");
            returnUrl.searchParams.delete("step");

            returnUrl.hash = "wfh-approval-details";

        } else {

            returnUrl.hash = "";

            returnUrl.searchParams.set("guide", "assign-wfh");
            returnUrl.searchParams.set("step", "assign-wfh-step-1");

        }

        sessionStorage.setItem(
            "vauraGuideReturn",
            returnUrl.href
        );

        const destinationUrl = new URL(referenceLink.href);

        destinationUrl.searchParams.set("reference", "true");

        document.body.classList.add("page-exit");

        setTimeout(function() {

            window.location.href = destinationUrl.href;

        }, 250);

        return;

    }


    // Guide Buttons
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        const guideName = guideButton.dataset.guide;

        if (
            guideName !== "assign-wfh" &&
            guideName !== "edit-wfh" &&
            guideName !== "end-wfh" &&
            guideName !== "back-to-wfh"
        ) {
            return;
        }

        contentArea.classList.add("page-change");

        setTimeout(function() {

           if (guideName === "assign-wfh") {

                showAssignWFHGuide();

            } else if (guideName === "edit-wfh") {

                showEditWFHGuide();

            } else if (guideName === "end-wfh") {

                showEndWFHGuide();

            } else if (guideName === "back-to-wfh") {

                showWFH();

            }

            contentArea.scrollTop = 0;

            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    contentArea.classList.remove("page-change");

                });

            });

        }, 200);

        return;

    }


    // ==============================
    // Next Step
    // ==============================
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


    // ==============================
    // Previous Step
    // ==============================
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
const wfhUrlParams = new URLSearchParams(
    window.location.search
);

if (wfhUrlParams.get("guide") === "assign-wfh") {

    showAssignWFHGuide();

    const requestedStep = document.getElementById(
        wfhUrlParams.get("step")
    );

    if (requestedStep) {

        requestedStep.setAttribute("open", "");

        setTimeout(function() {

            requestedStep.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 150);

    }

} else {

    showWFH();

}

if (window.location.hash === "#wfh-approval-details") {

    setTimeout(function() {

        const approvalDetails = document.getElementById(
            "wfh-approval-details"
        );

        if (approvalDetails) {

            approvalDetails.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }, 150);

}
