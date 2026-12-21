
// ==============================
// Attendance Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);


// ==============================
// Show Attendance Main Content
// ==============================
function showAttendance() {

    contentArea.innerHTML = `
        <div class="module-main-heading">

            <h2>Attendance</h2>

            <a href="../index.html#modules" class="module-home-back">
                ← Back to Home
            </a>

        </div>


        <!-- About Attendance -->
        <section class="module-intro">

            <h3>About the Attendance Module</h3>

            <p>
                The Attendance module allows users to monitor
                and manage employee attendance within the branch.
                Users can review daily and monthly attendance,
                track employee check-ins and check-outs,
                view leave and work-from-home information,
                and access employee punch records.
            </p>

        </section>

        <!-- Attendance Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The Attendance Dashboard provides a summary of
                employee attendance within the branch.
                Users can switch between Day and Month views
                and filter information by date and department.
            </p>

            <p>
                The overview cards display the total number of employees,
                checked-in employees, employees who have not checked in,
                employees on leave, employees working from home,
                and checked-out employees.The system uses different colors to help users easily distinguish between attendance statuses.
            </p>

            <p>
                The Employees and Punch Records cards provide quick
                access to employee attendance details and recorded
                check-in and check-out times.
            </p>

            <p>
                The Arrival Pattern section displays employee arrival
                times and late arrivals, while the Department Attendance
                Mix section provides a breakdown of presence,
                work from home, leave, and absence by department.
            </p>

            <img
                src="../../images/attendance-overview-01.png"
                alt="Attendance Dashboard overview and attendance insights"
            >

        </section>

        <!-- What Can You Do Here -->
        <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>

                <li>
                    <button
                        class="guide-link"
                        data-guide="manage-employee-attendance"
                    >
                        How to Manage Employee Attendance
                    </button>
                </li>

                <li>
                    <button
                        class="guide-link"
                        data-guide="manage-punch-records"
                    >
                        How to View and Filter Punch Records
                    </button>
                </li>

            </ul>

        </section>
    `;

}


// ==============================
// Manage Employee Attendance Guide
// ==============================
function showManageEmployeeAttendanceGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Manage Employee Attendance</h2>

                <p>
                    Follow these steps to view and manage
                    employee attendance in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-attendance"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Employee Attendance</span>
                </summary>

                <div class="step-details">

                    <p>
                        On the Attendance Dashboard, you can see
                        two buttons on the right side.
                        Click the Employees button to view
                        employee attendance records.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-01.png"
                        alt="Open employee attendance"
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
                    <span>Review Employee Attendance</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking the Employees button,
                        the employee attendance interface will appear.
                    </p>

                    <p>
                        The summary cards display total employees,
                        present employees, absent employees,
                        late employees, and employees on leave.
                    </p>

                    <p>
                        <strong>
                            If an employee has not recorded their attendance,
                            whether through the Self Portal, a biometric
                            device, or any other method, the system will,
                            by default, show them as Absent.
                        </strong>
                    </p>

                    <p>
                        You can use the available search and filter
                        options to find specific employees.
                    </p>

                    <p>
                        <strong>
                            If you cannot see employees here,
                            refer to Step 3 to resolve this issue.
                        </strong>
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-02.png"
                        alt="Employee attendance summary and filters"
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
            <details
                class="guide-step"
                id="employee-attendance-step-3"
            >

                <summary>
                    <span class="step-number">3</span>
                    <span>Ensure Employees Have Assigned Shifts</span>
                </summary>

                <div class="step-details">

                    <p>
                        For employees to appear in the attendance list,
                        a working shift must be assigned to each employee.
                    </p>

                    <p>
                        Go to the Employees module, select the
                        relevant employee, and open the Job Assignment
                        section to assign a working shift.
                    </p>

                    <p>
                        If you have not assigned shifts to your
                        employees yet, complete this process first.
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help assigning a working shift,
                            use this guide:
                        </strong>

                        <a
                            href="../employee-management/employee-details.html?tab=job-assignment&amp;step=job-assignment-step-2&amp;from=attendance"
                            class="inline-guide-link reference-guide-link"
                        >
                            Shift Assignment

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
                        src="../attendance-images/employee-attendance-03.png"
                        alt="Assign a working shift through Job Assignment"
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
                    <span>Open the Attendance Edit Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        Find the employee whose attendance you
                        want to manage and click the pencil icon
                        to open the attendance edit form.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-04.png"
                        alt="Open the employee attendance edit form"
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
                    <span>Review the Attendance Edit Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking the pencil icon,
                        the attendance edit form will appear
                        on the right side of the interface.
                    </p>

                    <p>
                        Here, you can edit the attendance
                        information of the selected employee.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-05.png"
                        alt="Employee attendance edit form"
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
                    <span>Update Attendance Status and Location</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the appropriate Attendance Status
                        and Location from the available options,
                        based on the employee's actual attendance.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-06.png"
                        alt="Update attendance status and location"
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
                    <span>Update Check-In and Check-Out Times</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the employee's actual check-in
                        and check-out times in the
                        corresponding fields, where applicable.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-07.png"
                        alt="Update employee check-in and check-out times"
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
                    <span>Update Time Metrics</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Time Metrics section,
                        enter the appropriate values based
                        on the employee's actual attendance
                        and working hours.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-08.png"
                        alt="Update employee attendance time metrics"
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
                    <span>Save Attendance Changes</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required changes,
                        review the attendance information
                        and click the Save button.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-09.png"
                        alt="Save employee attendance changes"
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
                    <span>Confirm the Updated Attendance</span>
                </summary>

                <div class="step-details">

                    <p>
                        After saving successfully, the updated
                        attendance information will appear
                        in the employee attendance list.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-10.png"
                        alt="Successfully updated employee attendance"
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
                    <span>Export Employee Attendance to Excel</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to download an Excel sheet containing
                        attendance details for all employees, click the
                        export button in the top-right corner.
                    </p>

                    <img
                        src="../attendance-images/employee-attendance-11.png"
                        alt="Export employee attendance details to Excel"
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
// View and Filter Punch Records
// ==============================
function showPunchRecordsGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to View and Filter Punch Records</h2>

                <p>
                    Follow these steps to view and filter
                    employee punch records in VAura.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-attendance"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Punch Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        On the Attendance Dashboard,
                        click the Punch Records button
                        on the right side.
                    </p>

                    <img
                        src="../attendance-images/punch-records-01.png"
                        alt="Open Punch Records"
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
                    <span>Review Punch Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        The summary cards display the total punches,
                        check-ins, check-outs, eligible punches,
                        and non-eligible punches.
                    </p>

                    <p>
                        The table displays recorded punch times,
                        employee details, attendance sources,
                        device IDs, terminals, and eligibility.
                    </p>

                    <p>
                        <strong>
                            Note: If no punch records are available
                            for the selected period and filters,
                            this table will remain empty.
                            This may occur when employees have not
                            recorded their attendance through a
                            supported attendance method, or when
                            punch records have not yet been
                            synchronized with the system.
                        </strong>
                    </p>

                    <p>
                        Check the selected date and filters.
                        If records are still missing, contact
                        your system administrator.
                    </p>

                    <img
                        src="../attendance-images/punch-records-02.png"
                        alt="Punch Records overview and summary cards"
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
                    <span>Search and Filter Punch Records</span>
                </summary>

                <div class="step-details">

                    <p>
                        Users can switch between Day, Month,
                        and Range views to review punch records
                        for a specific period.
                    </p>

                    <p>
                        Use the search bar to find records by
                        employee name, Punch ID, or Employee ID.
                    </p>

                    <p>
                        You can also filter records by department,
                        team, attendance source, and eligibility.
                    </p>

                    <img
                        src="../attendance-images/punch-records-03.png"
                        alt="Search and filter punch records"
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

        document.body.classList.add("page-exit");

        setTimeout(function() {

            window.location.href = referenceLink.href;

        }, 250);

        return;

    }


    // Guide Buttons
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        const guideName = guideButton.dataset.guide;

        if (
            guideName !== "manage-employee-attendance" &&
            guideName !== "manage-punch-records" &&
            guideName !== "back-to-attendance"
        ) {
            return;
        }

        contentArea.classList.add("page-change");

        setTimeout(function() {

            if (guideName === "manage-employee-attendance") {

                showManageEmployeeAttendanceGuide();

            } else if (guideName === "manage-punch-records") {

                showPunchRecordsGuide();

            } else if (guideName === "back-to-attendance") {

                showAttendance();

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
const attendanceUrlParams = new URLSearchParams(
    window.location.search
);

if (
    attendanceUrlParams.get("guide") ===
    "manage-employee-attendance"
) {

    showManageEmployeeAttendanceGuide();

    const requestedStep = document.getElementById(
        attendanceUrlParams.get("step")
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

    showAttendance();

}
