// ==============================
// Employee Management Elements
// ==============================
const menuLinks = document.querySelectorAll(".employee-menu a");
const contentArea = document.querySelector(".employee-content");


// ==============================
// Show Main Content
// ==============================
function showContent(moduleName) {

    if (moduleName === "directory") {

        contentArea.innerHTML = `
           <div class="module-main-heading">

                <h2>Directory</h2>

                <a href="/index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Directory Section</h3>

                <p>
                    The Directory section allows users to view,
                    search, filter, and manage employee information in VAura.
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


            <!-- What Can You Do Here -->
            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-employee"
                        >
                            How to Add a New Employee
                        </button>
                    </li>

                </ul>

            </section>
        `;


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

    }

}


// ==============================
// Add New Employee Guide
// ==============================
function showAddEmployeeGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Add a New Employee</h2>

                <p>
                    Follow these steps to add a new employee in VAura.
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
                        On the Employees page, click the Add Employee
                        button to open the form for adding a new employee.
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
                        click the Back button in the top-right corner.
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
                        or take a new photo using the available buttons.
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
                        Scroll down and complete the Name Details section.
                    </p>

                    <p>
                        Some fields are required and cannot be left blank.
                        Required fields are marked with an asterisk (*).
                    </p>

                    <p>
                        This marking is used throughout the entire form,
                        so remember to complete all required fields.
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
                        click the Continue button to move to the next step.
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
                        will update automatically based on the selected location.
                    </p>

                    <p>
                        You can also select whether the employee
                        is a resident at that location by choosing Yes or No.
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
                        Then click the Continue button to move forward.
                        If you want to return to the previous step,
                        click the Back button.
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
                        different available options.
                        Select the appropriate option for each classification.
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
                        keep the Resignation Date field blank.
                    </p>

                    <p>
                        After completing the date information,
                        click the Continue button.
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
                        Select a Document Type from the available options
                        and enter the required document information.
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
                        in the Remarks field.
                    </p>

                    <p>
                        You can upload an existing image of the document
                        or take a new photo using the available buttons.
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
                        Scroll further down the form
                        to view a short summary of the employee information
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
                        Before clicking it,
                        check that the employee creation requirements
                        show 100% complete.
                    </p>

                    <p>
                        Once everything is complete,
                        click the Submit button.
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
                        After submission,
                        the new employee will be added successfully
                        to the employee list.
                    </p>

                    <p>
                        You can also see the updated employee
                        summary cards at the top of the Employees page.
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


            <!-- Step 16 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">16</span>
                    <span>View and Manage the Employee</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click an employee from the employee list
                        to open the employee details page.
                    </p>

                    <p>
                        From this page,
                        you can view all information related to the employee.
                    </p>

                    <p>
                        You can also use the available action buttons
                        to Edit, Delete, or Deactivate the employee.
                    </p>

                    <img
                        src="../image3/add-employee-16.png"
                        alt="View and manage employee details"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- After Employee Creation -->
            <section class="after-employee-section">

                <h3>After Adding an Employee</h3>

                <p>
                    The guides below explain how to manage,
                    update, and assign additional information
                    after an employee has been created.
                </p>

                <p>
                    If you want to learn how to edit employee details
                    or assign additional information,
                    continue with this guide.
                </p>

                <a
                    href="employee-details.html?from=add-employee"
                    class="guide-link employee-manage-link"
                >
                    Manage an Existing Employee
                </a>

            </section>


        </section>
    `;

}


// ==============================
// Sidebar Navigation
// ==============================
menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();


        // Remove active class
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });


        // Add active class
        link.classList.add("active");


        const moduleName = link.dataset.module;


        // Start animation
        contentArea.classList.add("page-change");


        setTimeout(function() {

            showContent(moduleName);

            contentArea.classList.remove("page-change");

        }, 200);

    });

});


// ==============================
// Guide Navigation
// ==============================
contentArea.addEventListener("click", function(event) {

    // --------------------------------
    // Next Step
    // --------------------------------
    const nextButton = event.target.closest(".next-step");

    if (nextButton) {

        const currentStep = nextButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);


        if (currentIndex < allSteps.length - 1) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex + 1].setAttribute("open", "");

            allSteps[currentIndex + 1].scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        return;
    }


    // --------------------------------
    // Previous Step
    // --------------------------------
    const prevButton = event.target.closest(".prev-step");

    if (prevButton) {

        const currentStep = prevButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);


        if (currentIndex > 0) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex - 1].setAttribute("open", "");

            allSteps[currentIndex - 1].scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        return;
    }


    // --------------------------------
    // Main Guide Navigation
    // --------------------------------
    const guideButton = event.target.closest("[data-guide]");

    if (!guideButton) return;


    const guideName = guideButton.dataset.guide;


    contentArea.classList.add("page-change");


    setTimeout(function() {

        if (guideName === "add-employee") {

            showAddEmployeeGuide();

        } else if (guideName === "back-to-employees") {

            showContent("employees");

        }


        contentArea.classList.remove("page-change");

    }, 200);

});


// ==============================
// Default Page / Return Navigation
// ==============================
const employeePageParams = new URLSearchParams(
    window.location.search
);

const requestedGuide = employeePageParams.get(
    "guide"
);

const returnLocation = employeePageParams.get(
    "returnTo"
);


if (requestedGuide === "add-employee") {

    // Open the Add Employee guide
    showAddEmployeeGuide();


    // Return to the After Adding an Employee section
    if (returnLocation === "after-employee") {

        requestAnimationFrame(function() {

            const afterEmployeeSection =
                contentArea.querySelector(
                    ".after-employee-section"
                );

            if (afterEmployeeSection) {

                afterEmployeeSection.scrollIntoView({
                    behavior: "auto",
                    block: "center"
                });

            }

        });

    }

} else {

    // Normal Employee Management page
    showContent("directory");

}


// ==============================
// Open Employee Details Page
// ==============================
document.addEventListener("click", function(event) {

    const manageLink = event.target.closest(
        ".employee-manage-link"
    );

    if (!manageLink) return;

    event.preventDefault();

    const nextPage = manageLink.href;

    document.body.classList.add("page-exit");

    setTimeout(function() {
        window.location.href = nextPage;
    }, 250);

});