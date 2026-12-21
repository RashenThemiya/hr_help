
// ==============================
// 1. Employee Management Elements
// ==============================

const menuLinks = document.querySelectorAll(
    ".employee-menu a[data-module]"
);

const contentArea = document.querySelector(
    ".employee-content"
);

const directoryLink = document.querySelector(
    '.employee-menu a[data-module="directory"]'
);

const directoryToggle = document.querySelector(
    ".employee-directory-toggle"
);

const directoryOptions = document.querySelector(
    ".employee-directory-options"
);

const employeeSidebarGuides = document.querySelectorAll(
    ".employee-sidebar-guide"
);

let currentEmployeeGuide = "";
let employeeNavigationTimer;


// ==============================
// 2. Show Main Content
// ==============================

function showContent(moduleName) {

    if (moduleName === "directory") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Directory</h2>

                <a href="../index.html#modules"
                   class="module-home-back">
                    ← Back to Home
                </a>

            </div>


            <!-- About Directory -->
            <section class="module-intro">

                <h3>About the Directory Section</h3>

                <p>
                    The Directory section allows users to view,
                    search, filter, and manage employee information
                    in VAura.
                </p>

            </section>


            <!-- Employee Status Overview -->
            <section class="employee-overview-section">

                <h3>Employee Status Overview</h3>

                <p>
                    These status cards provide a quick summary
                    of employees based on their current status.
                </p>

                <p>
                    You can see totals for All Employees,
                    Active, Inactive, Terminated, Resigned,
                    and Pending employees.
                </p>

                <img
                    src="../image3/employee-status-overview.png"
                    alt="Employee status overview cards"
                >

            </section>


            <!-- Search and Filter Employees -->
            <section class="employee-overview-section">

                <h3>Search and Filter Employees</h3>

                <p>
                    Use the available search and filter options
                    to quickly find employee records.
                </p>

                <p>
                    Employees can be filtered using
                    Department, Designation, Status,
                    Type, and Employee Number.
                </p>

                <p>
                    The matching employee records
                    will appear in the table below.
                </p>

                <img
                    src="../image3/employee-search-filter.png"
                    alt="Search and filter employee records"
                >

            </section>
        `;

        highlightEmployeeSidebar("overview");

    } else if (moduleName === "teams") {

        contentArea.innerHTML = `
            <h2>Teams</h2>

            <section class="module-intro">

                <h3>About the Teams Section</h3>

                <p>
                    The Teams section allows users to view
                    and manage employee teams in VAura.
                </p>

            </section>
        `;

        highlightEmployeeSidebar("");

        menuLinks.forEach(function(link) {

            link.classList.toggle(
                "active",
                link.dataset.module === "teams"
            );

        });

    }

    contentArea.scrollTop = 0;

}


// ==============================
// 3. Add New Employee Guide
// ==============================

function showAddEmployeeGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Add a New Employee</h2>

                <p>
                    Follow these steps to add a new employee
                    in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-employees"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Add Employee Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        In Employee Management, select Employees.
                        On the Employees page, click the
                        <strong>Add Employee</strong> button to open
                        the form for adding a new employee.
                    </p>

                    <img
                        src="../image3/add-employee-01.png"
                        alt="Open Add Employee form"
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
                    <span>Review the Employee Creation Steps</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Add Employee,
                        the employee creation form will open.
                    </p>

                    <p>
                        At the top, you can see four step tabs
                        that must be completed one by one.
                    </p>

                    <p>
                        If you want to leave the form,
                        click the <strong>Back</strong> button
                        in the top-right corner.
                    </p>

                    <img
                        src="../image3/add-employee-02.png"
                        alt="Employee creation step tabs"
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
                    <span>Add a Profile Photo</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Personal section,
                        you can add a profile photo.
                    </p>

                    <p>
                        You can upload an existing photo
                        or take a new photo using the
                        available buttons.
                    </p>

                    <img
                        src="../image3/add-employee-03.png"
                        alt="Add employee profile photo"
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
                    <span>Complete the Name Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down and complete the
                        <strong>Name Details</strong> section.
                    </p>

                    <p>
                        Some fields are required and cannot
                        be left blank. Required fields are
                        marked with an asterisk (*).
                    </p>

                    <p>
                        This marking is used throughout the
                        entire form, so remember to complete
                        all required fields.
                    </p>

                    <img
                        src="../image3/add-employee-04.png"
                        alt="Complete employee name details"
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
                    <span>Complete Identity and Background Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Complete the Identity and Background fields.
                    </p>

                    <p>
                        After entering the required information,
                        click the <strong>Continue</strong> button
                        to move to the next step.
                    </p>

                    <img
                        src="../image3/add-employee-05.png"
                        alt="Complete identity and background details"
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


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    <span>Select the Employee Location</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Contact step,
                        first select the employee's location.
                    </p>

                    <p>
                        Search for a location and select it.
                        The map, latitude, and longitude fields
                        will update automatically based on the
                        selected location.
                    </p>

                    <p>
                        You can also select whether the employee
                        is a resident at that location by choosing
                        Yes or No.
                    </p>

                    <img
                        src="../image3/add-employee-06.png"
                        alt="Select employee location"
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


            <!-- Step 7 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">7</span>
                    <span>Complete the Contact Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down and complete the required
                        Contact Details fields.
                    </p>

                    <img
                        src="../image3/add-employee-07.png"
                        alt="Complete employee contact details"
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


            <!-- Step 8 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">8</span>
                    <span>Complete the Emergency Contact Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Complete the Emergency Contact details.
                    </p>

                    <p>
                        Then click the <strong>Continue</strong>
                        button to move forward. If you want to
                        return to the previous step, click the
                        <strong>Back</strong> button.
                    </p>

                    <img
                        src="../image3/add-employee-08.png"
                        alt="Complete emergency contact details"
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


            <!-- Step 9 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">9</span>
                    <span>Select Role and Classification Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Continue,
                        you will move to the Employment step.
                    </p>

                    <p>
                        First, select the employee's role
                        and classification details.
                    </p>

                    <p>
                        Each role and classification field provides
                        different available options. Select the
                        appropriate option for each classification.
                    </p>

                    <img
                        src="../image3/add-employee-09.png"
                        alt="Select employee role and classification"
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


            <!-- Step 10 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">10</span>
                    <span>Complete the Employment Dates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Complete the required Employment Dates.
                    </p>

                    <p>
                        Since this is a newly added employee,
                        keep the <strong>Resignation Date</strong>
                        field blank.
                    </p>

                    <p>
                        After completing the date information,
                        click the <strong>Continue</strong> button.
                    </p>

                    <img
                        src="../image3/add-employee-10.png"
                        alt="Complete employee employment dates"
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


            <!-- Step 11 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">11</span>
                    <span>Complete the Employee Document Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Next, complete the Employee Documents section.
                    </p>

                    <p>
                        Select a <strong>Document Type</strong>
                        from the available options and enter
                        the required document information.
                    </p>

                    <p>
                        Make sure the information you enter
                        matches the selected document type.
                    </p>

                    <img
                        src="../image3/add-employee-11.png"
                        alt="Complete employee document details"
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


            <!-- Step 12 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">12</span>
                    <span>Add Remarks and Upload the Document</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable description
                        in the <strong>Remarks</strong> field.
                    </p>

                    <p>
                        You can upload an existing image of
                        the document or take a new photo
                        using the available buttons.
                    </p>

                    <img
                        src="../image3/add-employee-12.png"
                        alt="Add document remarks and upload document"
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


            <!-- Step 13 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">13</span>
                    <span>Review the Employee Summary</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll further down the form to view
                        a short summary of the employee information
                        that has been entered.
                    </p>

                    <img
                        src="../image3/add-employee-13.png"
                        alt="Review employee summary"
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


            <!-- Step 14 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">14</span>
                    <span>Check Completion and Submit</span>
                </summary>

                <div class="step-details">

                    <p>
                        At the end of the form,
                        you will see a green Submit button.
                    </p>

                    <p>
                        Before clicking it, check that the
                        employee creation requirements show
                        <strong>100% complete</strong>.
                    </p>

                    <p>
                        Once everything is complete,
                        click the <strong>Submit</strong> button.
                    </p>

                    <img
                        src="../image3/add-employee-14.png"
                        alt="Check employee completion and submit"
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


            <!-- Step 15 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">15</span>
                    <span>Confirm the New Employee</span>
                </summary>

                <div class="step-details">

                    <p>
                        After submission, the new employee
                        will be added successfully to the
                        employee list.
                    </p>

                    <p>
                        You can also see the updated employee
                        summary cards at the top of the
                        Employees page.
                    </p>

                    <img
                        src="../image3/add-employee-15.png"
                        alt="New employee added successfully"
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



        </section>
    `;

    highlightEmployeeSidebar("add-employee");

    contentArea.scrollTop = 0;

}


// ==============================
// 4. Content Transition
// ==============================

function changeEmployeeContent(renderContent) {

    clearTimeout(employeeNavigationTimer);

    contentArea.classList.add("page-change");

    employeeNavigationTimer = setTimeout(function() {

        renderContent();

        contentArea.classList.remove("page-change");

    }, 200);

}


// ==============================
// 5. Main Sidebar Navigation
// ==============================

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const moduleName = link.dataset.module;

        changeEmployeeContent(function() {

            showContent(moduleName);

        });

    });

});


// ==============================
// 6. Expand / Collapse Directory
// ==============================

function setDirectoryExpanded(isOpen) {

    if (!directoryOptions || !directoryToggle) return;

    directoryOptions.hidden = !isOpen;

    directoryToggle.textContent = isOpen ? "⌃" : "⌄";

    directoryToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

}


if (directoryToggle && directoryOptions) {

    directoryToggle.addEventListener("click", function() {

        setDirectoryExpanded(directoryOptions.hidden);

    });

}


// ==============================
// 7. Highlight Selected Guide
// ==============================

function highlightEmployeeSidebar(guideName) {

    currentEmployeeGuide = guideName;

    employeeSidebarGuides.forEach(function(button) {

        const isSelected =
            button.dataset.sidebarGuide === guideName;

        button.classList.toggle("selected", isSelected);

        if (isSelected) {

            button.setAttribute("aria-current", "true");

        } else {

            button.removeAttribute("aria-current");

        }

    });


    // Highlight the Directory module
    if (guideName !== "") {

        menuLinks.forEach(function(link) {

            link.classList.remove("active");

        });

        if (directoryLink) {

            directoryLink.classList.add("active");

        }

        setDirectoryExpanded(true);

    }

}


// ==============================
// 8. Sidebar Guide Navigation
// ==============================

employeeSidebarGuides.forEach(function(button) {

    button.addEventListener("click", function() {

        const guideName = button.dataset.sidebarGuide;

        if (guideName === "overview") {

            changeEmployeeContent(function() {

                showContent("directory");

            });

        } else if (guideName === "add-employee") {

            changeEmployeeContent(function() {

                showAddEmployeeGuide();

            });

        } else if (guideName === "manage-employee") {

            openEmployeeDetails();

        }

    });

});


// ==============================
// 9. Open Employee Details Page
// ==============================

function openEmployeeDetails() {

    clearTimeout(employeeNavigationTimer);

    let nextPage = "employee-details.html";

    // Preserve return navigation from the Add Employee guide
    if (currentEmployeeGuide === "add-employee") {

        nextPage += "?from=add-employee";

    }

    document.body.classList.add("page-exit");

    setTimeout(function() {

        window.location.href = nextPage;

    }, 250);

}


// ==============================
// 10. Step Back / Next Navigation
// ==============================

function navigateEmployeeStep(stepButton) {

    const currentStep = stepButton.closest(".guide-step");

    if (!currentStep) return;

    const allSteps = Array.from(
        currentStep.parentElement.children
    ).filter(function(step) {

        return step.classList.contains("guide-step");

    });

    const currentIndex = allSteps.indexOf(currentStep);

    let targetStep;


    // Next Step
    if (stepButton.classList.contains("next-step")) {

        targetStep = allSteps[currentIndex + 1];

    }


    // Previous Step
    if (stepButton.classList.contains("prev-step")) {

        targetStep = allSteps[currentIndex - 1];

    }


    // Open the selected step
    if (targetStep) {

        currentStep.removeAttribute("open");

        targetStep.setAttribute("open", "");

        targetStep.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// ==============================
// 11. Main Guide Navigation
// ==============================

contentArea.addEventListener("click", function(event) {

    // Step Back / Next Buttons
    const stepButton = event.target.closest(
        ".next-step, .prev-step"
    );

    if (stepButton) {

        event.preventDefault();

        navigateEmployeeStep(stepButton);

        return;

    }


    // Main Guide Buttons
    const guideButton = event.target.closest("[data-guide]");

    if (!guideButton) return;

    const guideName = guideButton.dataset.guide;

    if (guideName === "add-employee") {

        changeEmployeeContent(function() {

            showAddEmployeeGuide();

        });

    } else if (guideName === "back-to-employees") {

        changeEmployeeContent(function() {

            showContent("directory");

        });

    }

});


// ==============================
// 12. Default / Return Navigation
// ==============================

const employeePageParams = new URLSearchParams(
    window.location.search
);

const requestedGuide = employeePageParams.get("guide");

if (requestedGuide === "add-employee") {

    showAddEmployeeGuide();

} else {

    showContent("directory");

}
