// ==============================
// Employee Details Elements
// ==============================
const detailLinks = document.querySelectorAll(
    ".employee-detail-link"
);

const detailContent = document.getElementById(
    "employee-details-content-area"
);


// ==============================
// Show Employee Detail Tab
// ==============================
function showEmployeeDetailTab(tabName) {

    // ------------------------------
    // Personal Details
    // ------------------------------
    if (tabName === "personal-details") {

        detailContent.innerHTML = `
            <h2>Personal Details</h2>

            <section class="module-intro">

                <h3>About Personal Details</h3>

                <p>
                    The Personal Details section allows users to view
                    and update an employee's personal information,
                    contact details, address, coordinates, and documents.
                </p>

            </section>


            <section class="guide-content">


                <!-- Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Open Personal Details</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click an employee to open the employee details page.
                        </p>

                        <p>
                            The Personal Details tab loads by default.
                            If you want to make changes,
                            click the pencil icon.
                        </p>

                        <img
                            src="../image3/personal-details-01.png"
                            alt="Open employee Personal Details"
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
                        <span>Update Contact Details</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            In this section,
                            you can update the employee's contact information.
                        </p>

                        <img
                            src="../image3/personal-details-02.png"
                            alt="Update employee contact details"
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
                        <span>Update Address and Coordinates</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Scroll down the form to find the address section.
                        </p>

                        <p>
                            Here, you can update the employee's
                            address details and coordinates.
                        </p>

                        <img
                            src="../image3/personal-details-03.png"
                            alt="Update employee address and coordinates"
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
                        <span>Add Personal Documents</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Scroll down to the Personal Documents section
                            and click the Add button.
                        </p>

                        <p>
                            Complete the required fields
                            and upload a file if needed.
                        </p>

                        <p>
                            Then click the Add Document button.
                        </p>

                        <img
                            src="../image3/personal-details-04.png"
                            alt="Add employee personal document"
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
                        <span>Update Coordinates Using the Map</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            You can also click directly on the map
                            to update the employee's coordinates.
                        </p>

                        <img
                            src="../image3/personal-details-05.png"
                            alt="Update employee coordinates using map"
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
                        <span>Save the Changes</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After making the required changes,
                            click the Save button to save the updated employee information.
                        </p>

                        <img
                            src="../image3/personal-details-06.png"
                            alt="Save employee personal detail changes"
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


    // ------------------------------
    // Employment Details
    // ------------------------------
    } else if (tabName === "employment-details") {

        detailContent.innerHTML = `
            <h2>Employment Details</h2>

            <section class="module-intro">

                <h3>About Employment Details</h3>

                <p>
                    The Employment Details section allows users to view
                    and update an employee's role, classification,
                    key dates, work location, and employment documents.
                </p>

            </section>


            <section class="guide-content">


                <!-- Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Open Employment Details</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click an employee and select
                            the Employment Details tab.
                        </p>

                        <p>
                            If you want to make changes,
                            click the pencil icon.
                        </p>

                        <img
                            src="../image3/employment-details-01.png"
                            alt="Open employee Employment Details"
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
                        <span>Update Role and Classification</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            In this section,
                            you can update the employee's
                            role and classification details.
                        </p>

                        <img
                            src="../image3/employment-details-02.png"
                            alt="Update employee role and classification"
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
                        <span>Update Key Dates</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Here, you can update
                            the employee's key employment dates.
                        </p>

                        <img
                            src="../image3/employment-details-03.png"
                            alt="Update employee key dates"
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
                        <span>Update Work Location</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            In this section,
                            you can update the employee's work location.
                        </p>

                        <img
                            src="../image3/employment-details-04.png"
                            alt="Update employee work location"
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
                        <span>Add an Employment Document</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Scroll to the Employment Documents section
                            and click the Add button.
                        </p>

                        <p>
                            Complete the required fields
                            in the document form.
                        </p>

                        <p>
                            You can also upload a file if needed.
                            The file upload is optional.
                        </p>

                        <p>
                            After completing the information,
                            click the Add Document button.
                        </p>

                        <img
                            src="../image3/employment-details-05.png"
                            alt="Add employee employment document"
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
                        <span>Save the Changes</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After making the required changes
                            in Employment Details,
                            click the Save button.
                        </p>

                        <p>
                            This will save the updated employee information.
                        </p>

                        <img
                            src="../image3/employment-details-06.png"
                            alt="Save employee employment detail changes"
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


    // ------------------------------
    // Job Assignment
    // ------------------------------
    } else if (tabName === "job-assignment") {

        detailContent.innerHTML = `
            <h2>Job Assignment</h2>

            <section class="module-intro">

                <h3>About Job Assignment</h3>

                <p>
                    The Job Assignment section allows users to manage
                    an employee's department, working shift,
                    team, and designation assignments.
                </p>

            </section>


            <section class="guide-content">


                <!-- Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Open Job Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click an employee and select
                            the Job Assignment tab.
                        </p>

                        <p>
                            Here, you can view and manage
                            the employee's department
                            and working shift details.
                        </p>

                        <img
                            src="../image3/job-assignment-01.png"
                            alt="Open employee Job Assignment"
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
                    id="job-assignment-step-2"
                >

                    <summary>
                        <span class="step-number">2</span>
                        <span>Edit Department and Shift Assignment</span>
                    </summary>

                    <div class="step-details">

                        

                        <p>
                            Select the required Department
                            and Working Shift from the available options.
                        </p>

                        <p>
                            Departments and working shifts must first be created
                            in Settings before they appear here.
                        </p>


                       <p class="inline-guide-text">

                            <strong>
                                If you need help creating a department,
                                use this guide:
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
                                            a2 2 0 0 1-2-2V5
                                            a2 2 0 0 1 2-2h5"
                                        ></path>

                                    </svg>
                                </span>
                            </a>

                        </p>


                        <p class="inline-guide-text">

                            <strong>
                                If you need help creating a working shift,
                                use this guide:
                            </strong>

                            <a
                                href="../Settings/settings.html?module=shifts"
                                class="inline-guide-link reference-guide-link"
                            >
                                Shifts Guide

                                <span class="external-link-icon">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">

                                        <path d="M14 3h7v7"></path>

                                        <path d="M10 14L21 3"></path>

                                        <path
                                            d="M21 14v5a2 2 0 0 1-2 2H5
                                            a2 2 0 0 1-2-2V5
                                            a2 2 0 0 1 2-2h5"
                                        ></path>

                                    </svg>
                                </span>
                            </a>

                        </p>

                        
                        <img
                            src="../image3/job-assignment-02.png"
                            alt="Edit employee department and shift assignment"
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
                        <span>Review the Department Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After saving,
                            the assigned department will appear here.
                        </p>

                        <p>
                            The calendar on the right side
                            will also update automatically
                            based on the assignment.
                        </p>

                        <p>
                            Click the pencil icon if you want
                            to edit the assignment or view more details.
                        </p>

                        <img
                            src="../image3/job-assignment-03.png"
                            alt="Review employee department assignment"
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
               <details
                    class="guide-step"
                    id="job-assignment-step-4"
                >

                    <summary>
                        <span class="step-number">4</span>
                        <span>Assign a Team</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            In this section,
                            you can assign a team to the employee.
                        </p>

                        <p>
                            Department-based teams must be created first.
                            If no team has been created,
                            no team options will appear here.
                        </p>


                        
                      <p class="inline-guide-text">

                            <strong>
                                If you need help creating a team,
                                use this guide:
                            </strong>

                            <a
                                href="../Settings/settings.html?module=departments&guide=create-teams"
                                class="inline-guide-link reference-guide-link"
                            >
                                Team Guide

                                <span class="external-link-icon">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">

                                        <path d="M14 3h7v7"></path>

                                        <path d="M10 14L21 3"></path>

                                        <path
                                            d="M21 14v5a2 2 0 0 1-2 2H5
                                            a2 2 0 0 1-2-2V5
                                            a2 2 0 0 1 2-2h5"
                                        ></path>

                                    </svg>
                                </span>
                            </a>

                        </p>

                      

                        <img
                            src="../image3/job-assignment-04.png"
                            alt="Assign a team to employee"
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
                        <span>Confirm the Team Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After assigning the team,
                            the assigned team will appear here.
                        </p>

                        <img
                            src="../image3/job-assignment-05.png"
                            alt="Employee team assigned successfully"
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
                <details
                    class="guide-step"
                    id="job-assignment-step-6"
                >

                    <summary>
                        <span class="step-number">6</span>
                        <span>Assign a Designation</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            In this section,
                            you can assign a designation to the employee.
                        </p>

                        <p>
                            Click the Assign button
                            to open the designation assignment form.
                        </p>

                        <p>
                            Select the required Designation.
                        </p>

                        <p>
                            Designations must first be created in Settings.
                            If no designation has been created,
                            no designation options will appear here.
                        </p>

                       

                        <p>
                            Enter the required Start Date.
                            The End Date is optional.
                        
                            After completing the details,
                            click the Save button.
                        </p>

                        <p class="inline-guide-text">

                            <strong>
                                If you need help creating a designation,
                                use this guide:
                            </strong>

                            <a
                                href="../Settings/settings.html?module=designations&guide=add-designation"
                                class="inline-guide-link reference-guide-link"
                            >
                                Designation Guide

                                <span class="external-link-icon">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">

                                        <path d="M14 3h7v7"></path>

                                        <path d="M10 14L21 3"></path>

                                        <path
                                            d="M21 14v5a2 2 0 0 1-2 2H5
                                            a2 2 0 0 1-2-2V5
                                            a2 2 0 0 1 2-2h5"
                                        ></path>

                                    </svg>
                                </span>
                            </a>

                        </p>

                       
                        <img
                            src="../image3/job-assignment-06.png"
                            alt="Assign designation to employee"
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
                        <span>Confirm the Designation Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After saving,
                            the assigned designation will appear here.
                        </p>

                        <img
                            src="../image3/job-assignment-07.png"
                            alt="Employee designation assigned successfully"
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


    // ------------------------------
    // Leave Policies
    // ------------------------------
    } else if (tabName === "leave-policies") {

        detailContent.innerHTML = `
            <h2>Leave Policies</h2>

            <section class="module-intro">

                <h3>About Leave Policies</h3>

                <p>
                    The Leave Policies section allows users to view
                    and assign leave policies to an employee.
                </p>

            </section>


            <section class="guide-content">


                <!-- Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Open Leave Policies</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click an employee and select
                            the Leave Policies tab.
                        </p>

                        <img
                            src="../image3/leave-policy-01.png"
                            alt="Open employee Leave Policies"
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
                        <span>Start Leave Policy Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click the Assign Policy button
                            to assign a leave policy to the employee.
                        </p>

                        <img
                            src="../image3/leave-policy-02.png"
                            alt="Click Assign Policy button"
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
                    id="leave-policy-step-3"
                >

                    <summary>
                        <span class="step-number">3</span>
                        <span>Complete Leave Policy Details</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Complete the required fields
                            in the leave policy assignment form.
                        </p>

                        <p>
                            Leave policies must first be created in Settings.
                            If no leave policy has been created,
                            no policy options will appear here.
                        </p>

                       <p class="inline-guide-text">

                            <strong>
                                If you need help creating a leave policy,
                                use this guide:
                            </strong>

                           <a
                                href="../Settings/settings.html?module=leave-policies"
                                class="inline-guide-link reference-guide-link"
                            >
                                Leave Policy Guide

                                <span class="external-link-icon">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">

                                        <path d="M14 3h7v7"></path>

                                        <path d="M10 14L21 3"></path>

                                        <path
                                            d="M21 14v5a2 2 0 0 1-2 2H5
                                            a2 2 0 0 1-2-2V5
                                            a2 2 0 0 1 2-2h5"
                                        ></path>

                                    </svg>
                                </span>
                            </a>

                        </p>

                        <p>
                            When you select a leave policy,
                            a summary of that policy will appear below.
                        </p>

                        <img
                            src="../image3/leave-policy-03.png"
                            alt="Complete leave policy assignment details"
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
                        <span>Save the Leave Policy</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After completing the required information,
                            click the Save button.
                        </p>

                        <img
                            src="../image3/leave-policy-04.png"
                            alt="Save employee leave policy assignment"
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
                        <span>Confirm the Leave Policy Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After saving,
                            the assigned leave policy will appear
                            successfully for the employee.
                        </p>

                        <img
                            src="../image3/leave-policy-05.png"
                            alt="Leave policy assigned successfully"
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

    // ------------------------------
    // Work From Home
    // ------------------------------
    } else if (tabName === "work-from-home") {

        detailContent.innerHTML = `
            <h2>Work From Home</h2>

            <section class="module-intro">

                <h3>About Work From Home</h3>

                <p>
                    The Work From Home section allows users to assign
                    Work From Home periods or specific WFH dates
                    to an employee.
                </p>

            </section>


            <section class="guide-content">


                <!-- Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Open Work From Home</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click an employee and select
                            the Work From Home tab.
                        </p>

                        <p>
                            Here, you can assign Work From Home
                            dates to the employee.
                        </p>

                        <img
                            src="../image3/wfh-01.png"
                            alt="Open employee Work From Home tab"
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
                        <span>Start a Work From Home Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click the Assign WFH button
                            to open the Work From Home assignment form.
                        </p>

                        <img
                            src="../image3/wfh-02.jpeg"
                            alt="Open Work From Home assignment form"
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
                        <span>Assign a Work From Home Period</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Enter the Start Date and End Date
                            for the Work From Home period.
                        </p>

                        <p>
                            You can also select the date range
                            directly from the calendar.
                        </p>

                        <p>
                            Click the Start Date first,
                            then select the End Date.
                        </p>

                        <p>
                            If you want to assign Work From Home permanently,
                            leave the End Date field blank.
                        </p>

                        <p>
                            After selecting the dates,
                            click the Assign button.
                        </p>

                        <img
                            src="../image3/wfh-03.png"
                            alt="Assign Work From Home date range"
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
                        <span>Confirm the Work From Home Period</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After assigning the dates,
                            the Work From Home days will appear
                            successfully on the calendar.
                        </p>

                        <img
                            src="../image3/wfh-04.png"
                            alt="Work From Home days shown on calendar"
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
                        <span>Assign Specific Work From Home Dates</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            You can also assign individual
                            Work From Home dates from the calendar.
                        </p>

                        <p>
                            Click individual dates on the calendar
                            to select or deselect them.
                        </p>

                        <p>
                            Holidays are excluded automatically.
                        </p>

                        <p>
                            After selecting the required dates,
                            click the Assign button.
                        </p>

                        <img
                            src="../image3/wfh-05.png"
                            alt="Assign specific Work From Home dates"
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
                        <span>Confirm the Specific WFH Dates</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            After assigning the selected dates,
                            the specific Work From Home dates
                            will appear successfully on the calendar.
                        </p>

                        <img
                            src="../image3/wfh-06.png"
                            alt="Specific Work From Home dates added successfully"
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


    // ------------------------------
    // Payroll Assignment
    // ------------------------------
    } else if (tabName === "payroll-assignment") {

        showPayrollAssignment();


    // ------------------------------
    // Performance History
    // ------------------------------
    } else if (tabName === "performance-history") {

        detailContent.innerHTML = `
            <h2>Performance History</h2>

            <section class="module-intro">

                <h3>About Performance History</h3>

                <p>
                    This section displays performance information
                    recorded for the employee.
                </p>

            </section>

            <p class="guide-placeholder">
                Performance History guide steps will be added here.
            </p>
        `;


    // ------------------------------
    // Promotion History
    // ------------------------------
    } else if (tabName === "promotion-history") {

        detailContent.innerHTML = `
            <h2>Promotion History</h2>

            <section class="module-intro">

                <h3>About Promotion History</h3>

                <p>
                    This section displays promotion information
                    related to the employee.
                </p>

            </section>

            <p class="guide-placeholder">
                Promotion History guide steps will be added here.
            </p>
        `;


    // ------------------------------
    // Bank Details
    // ------------------------------
    } else if (tabName === "bank-details") {

    showBankDetailsGuide();

    // ------------------------------
    // Asset Assignment
    // ------------------------------
    } else if (tabName === "asset-assignment") {

    showAssetAssignmentGuide();


    // ------------------------------
    // Social Presence
    // ------------------------------
    } else if (tabName === "social-presence") {

    showSocialPresenceGuide();

    }

}


// ==============================
// Payroll Assignment
// ==============================
function showPayrollAssignment() {

    detailContent.innerHTML = `
        <h2>Payroll Assignment</h2>

        <section class="module-intro">

            <h3>About Payroll Assignment</h3>

            <p>
                Payroll Assignment allows users to manage
                payroll-related settings assigned
                to the selected employee.
            </p>

        </section>


        <section class="employee-payroll-actions">

            <h3>What can you manage here?</h3>


            <div class="employee-payroll-grid">


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="earnings"
                >
                    Earnings
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="deductions"
                >
                    Deductions
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="currency"
                >
                    Currency
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="monthly-tax"
                >
                    Monthly Tax
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="special-earning-tax"
                >
                    Special Earning Tax
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="statutory-contribution"
                >
                    Statutory Contribution
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="no-pay"
                >
                    No-Pay
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="overtime"
                >
                    Overtime
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="delay-late-penalties"
                >
                    Delay & Late Penalties
                    <span>›</span>
                </button>


                <button
                    class="employee-payroll-option"
                    data-payroll-tab="early-leave-penalties"
                >
                    Early Leave Penalties
                    <span>›</span>
                </button>


            </div>

        </section>
    `;

}


// ==============================
// Payroll - Earnings Guide
// ==============================
function showPayrollEarningsGuide() {

    detailContent.innerHTML = `
        <h2>Payroll Assignment - Earnings</h2>

        <section class="module-intro">

            <h3>About Earnings</h3>

            <p>
                The Earnings section allows users to assign
                earning types and default amounts to an employee.
            </p>

        </section>


        <section
            class="guide-content payroll-subguide"
            data-payroll-subtab="earnings"
        >


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Earnings</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click an employee and select
                        the Payroll Assignment tab.
                    </p>

                    <p>
                        Then select Earnings
                        to view the employee's earning assignments.
                    </p>

                    <img
                        src="../image3/payroll-earnings-01.png"
                        alt="Open employee Payroll Earnings"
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
                id="payroll-earnings-step-2"
            >

                <summary>
                    <span class="step-number">2</span>
                    <span>Select an Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Assign button
                        to open the earning assignment form.
                    </p>

                    <p>
                        Select the required Earning Type
                        from the available options.
                    </p>

                    <p>
                        Earning Types must first be created in Settings.
                        If no earning types have been created,
                        no options will appear here.
                    </p>


                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating an earning type,
                            use this guide:
                        </strong>

                        <a
                            href="../Settings/settings.html?module=payroll&guide=earning-types"
                            class="inline-guide-link reference-guide-link"
                        >
                            Earning Types Guide

                            <span class="external-link-icon">

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >

                                    <path d="M14 3h7v7"></path>

                                    <path d="M10 14L21 3"></path>

                                    <path
                                        d="M21 14v5a2 2 0 0 1-2 2H5
                                        a2 2 0 0 1-2-2V5
                                        a2 2 0 0 1 2-2h5"
                                    ></path>

                                </svg>

                            </span>

                        </a>

                    </p>


                    <img
                        src="../image3/payroll-earnings-02.png"
                        alt="Select employee earning type"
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
                    <span>Enter the Default Amount</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the required amount
                        in the Default Amount field.
                    </p>

                    <img
                        src="../image3/payroll-earnings-03.png"
                        alt="Enter employee earning default amount"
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
                    <span>Assign the Earning</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option enabled
                        if the earning should be included
                        in payroll calculations.
                    </p>

                    <p>
                        Then click the Assign Earning button.
                    </p>

                    <img
                        src="../image3/payroll-earnings-04.png"
                        alt="Assign earning to employee"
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
                    <span>Confirm the Earning Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        After assigning the earning,
                        the earning type will appear
                        successfully for the employee.
                    </p>

                    <img
                        src="../image3/payroll-earnings-05.png"
                        alt="Employee earning assigned successfully"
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
 // Payroll - Deductions Guide
 // ==============================
 function showPayrollDeductionsGuide() {

     detailContent.innerHTML = `
         <h2>Payroll Assignment - Deductions</h2>

         <section class="module-intro">

             <h3>About Deductions</h3>

             <p>
                 The Deductions section allows users to assign
                 deduction types, monthly deduction amounts,
                 and deduction periods to an employee.
             </p>

         </section>


         <section
             class="guide-content payroll-subguide"
             data-payroll-subtab="deductions"
         >

             <!-- Step 1 -->
             <details class="guide-step">

                 <summary>
                     <span class="step-number">1</span>
                     <span>Open Deductions</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Click an employee and select
                         the Payroll Assignment tab.
                     </p>

                     <p>
                         Then click Deductions to view
                         the employee's deduction assignments.
                     </p>

                     <p>
                         Click the Assign button to assign
                         a new deduction to the employee.
                     </p>

                     <img
                         src="../image3/payroll-deductions-01.png"
                         alt="Open employee Payroll Deductions"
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
                 id="payroll-deductions-step-2"
             >

                 <summary>
                     <span class="step-number">2</span>
                     <span>Select a Deduction Type</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         After clicking Assign,
                         the Assign Deduction Type form appears.
                     </p>

                     <p>
                         Select the required Deduction Type
                         from the available options.
                     </p>

                     <p>
                         Deduction types must first be created
                         in Settings. If no deduction types have
                         been created, no deduction type options
                         will appear here.
                     </p>

                     <p class="inline-guide-text">

                         <strong>
                             If you need help creating a deduction type,
                             use this guide:
                         </strong>

                         <a
                             href="../Settings/settings.html?module=payroll&guide=deduction-types"
                             class="inline-guide-link reference-guide-link"
                         >
                             Deduction Types Guide

                             <span class="external-link-icon">

                                 <svg
                                     viewBox="0 0 24 24"
                                     aria-hidden="true"
                                 >

                                     <path d="M14 3h7v7"></path>

                                     <path d="M10 14L21 3"></path>

                                     <path
                                         d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"
                                     ></path>

                                 </svg>

                             </span>

                         </a>

                     </p>

                     <img
                         src="../image3/payroll-deductions-02.png"
                         alt="Select a deduction type"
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
                     <span>Enter the Deduction Amount</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Enter the required amount
                         in the Amount field.
                     </p>

                     <p>
                         This amount will be deducted
                         from the employee's salary every month
                         during the selected deduction period.
                     </p>

                     <img
                         src="../image3/payroll-deductions-03.png"
                         alt="Enter the monthly deduction amount"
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
                     <span>Select the Deduction Period</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Select the Start Month and End Month
                         to set the deduction period.
                     </p>

                     <p>
                         The deduction will be applied
                         every month during this period.
                     </p>

                     <p>
                         If the deduction should continue
                         without a specified end date,
                         leave the End Month field blank.
                     </p>

                     <img
                         src="../image3/payroll-deductions-04.png"
                         alt="Select deduction start and end months"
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
                     <span>Assign the Deduction</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Keep the Active option enabled
                         if the deduction should be applied
                         to the employee's payroll.
                     </p>

                     <p>
                         Then click the Assign Deduction button
                         to complete the assignment.
                     </p>

                     <img
                         src="../image3/payroll-deductions-05.png"
                         alt="Activate and assign the deduction"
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
                     <span>Confirm the Deduction Assignment</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         After successfully assigning
                         the deduction, the assigned deduction
                         type will appear in the employee's
                         deduction list.
                     </p>

                     <img
                         src="../image3/payroll-deductions-06.png"
                         alt="Deduction assigned successfully"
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
 // Payroll - Bankdetails Guide
 // ==============================
function showBankDetailsGuide() {

    detailContent.innerHTML = `
        <h2>Bank Details</h2>

        <section class="module-intro">

            <h3>About Bank Details</h3>

            <p>
                The Bank Details section allows users to assign
                and manage an employee's bank account information,
                paymaster description, and related documents.
            </p>

        </section>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Bank Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click an employee and select
                        the Bank Details tab.
                    </p>

                    <p>
                        You will see the Bank Details section.
                        Click the Add Bank Details button
                        in the top-right corner.
                    </p>

                    <img
                        src="../image3/bank-details-01.png"
                        alt="Open employee Bank Details"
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
                id="bank-details-step-2"
            >

                <summary>
                    <span class="step-number">2</span>
                    <span>Select a Bank and Branch</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the required Bank and Branch
                        from the available options.
                    </p>

                    <p>
                        Banks and their branches must first
                        be created in Settings before they
                        appear here.
                    </p>

                    <p>
                        You can also use a default bank
                        provided by the system. However,
                        you must create a branch under
                        that bank before selecting it.
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating banks
                            and branches, use this guide:
                        </strong>

                        <a
                            href="../Settings/settings.html?module=bank-details"
                            class="inline-guide-link reference-guide-link"
                        >
                            Bank Details Guide

                            <span class="external-link-icon">

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M14 3h7v7"></path>
                                    <path d="M10 14L21 3"></path>
                                    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>
                                </svg>

                            </span>

                        </a>

                    </p>

                    <img
                        src="../image3/bank-details-02.png"
                        alt="Select employee bank and branch"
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
                    <span>Enter Bank Account Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the employee's Account Number
                        and Account Holder Name
                        in the relevant fields.
                    </p>

                    <img
                        src="../image3/bank-details-03.png"
                        alt="Enter bank account number and account holder name"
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
                    <span>Enter Paymaster Description</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable Paymaster Description.
                        This field is optional.
                    </p>

                    <p>
                        Type {month} or {year} to insert
                        the current month or year.
                    </p>

                    <p>
                        For example, {month} {year}
                        becomes <strong>DECEMBER 2026</strong>.
                    </p>

                    <p>
                        Leave this field blank to use
                        the default description:
                        <strong>SALARY {month}</strong>.
                    </p>

                    <img
                        src="../image3/bank-details-04.png"
                        alt="Enter optional Paymaster Description"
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
                    <span>Save and Confirm Bank Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can also upload supporting documents
                        in this section. Document uploads
                        are optional.
                    </p>

                    <p>
                        After completing the required fields,
                        click the Save button.
                    </p>

                    <p>
                        Once saved successfully,
                        the assigned bank details will appear
                        in the employee's Bank Details section.
                    </p>

                    <img
                        src="../image3/bank-details-05.png"
                        alt="Save and confirm employee bank details"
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
 // Payroll - Asset Assignment Guide
 // ==============================
function showAssetAssignmentGuide() {

    detailContent.innerHTML = `
        <h2>Asset Assignment</h2>

        <section class="module-intro">

            <h3>About Asset Assignment</h3>

            <p>
                The Asset Assignment section allows users
                to assign company assets to an employee
                and view their assigned assets.
            </p>

        </section>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Asset Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click an employee and select
                        the Asset Assignment tab.
                    </p>

                    <p>
                        Click the Assign Asset button
                        to assign an asset to the employee.
                    </p>

                    <img
                        src="../image3/asset-assignment-01.png"
                        alt="Open Asset Assignment and click Assign Asset"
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
                id="asset-assignment-step-2"
            >

                <summary>
                    <span class="step-number">2</span>
                    <span>Select and Assign an Asset</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the required Asset Category
                        and an Asset under that category.
                    </p>

                    <p>
                        Asset categories are provided
                        by the system by default.
                    </p>

                    <p>
                        If no assets have been created
                        under the selected category,
                        no asset options will appear.
                    </p>

                    <p>
                        You must first create assets
                        in Settings before assigning them
                        to an employee.
                    </p>

                    <p class="inline-guide-text">

                        <strong>
                            If you need help creating assets,
                            use this guide:
                        </strong>

                        <a
                            href="../Settings/settings.html?module=branch-assets"
                            class="inline-guide-link reference-guide-link"
                        >
                            Branch Assets Guide

                            <span class="external-link-icon">

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M14 3h7v7"></path>
                                    <path d="M10 14L21 3"></path>
                                    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>
                                </svg>

                            </span>

                        </a>

                    </p>

                    <p>
                        After selecting the required asset,
                        click the Save button
                        in the top-right corner.
                    </p>

                    <img
                        src="../image3/asset-assignment-02.png"
                        alt="Select an asset category and asset"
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
                    <span>Confirm the Asset Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        After saving successfully,
                        the assigned asset will appear
                        in the employee's Asset Assignment section.
                    </p>

                    <img
                        src="../image3/asset-assignment-03.png"
                        alt="Asset assigned successfully"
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
 // Social Presence Guide
 // ==============================
 function showSocialPresenceGuide() {

     detailContent.innerHTML = `
         <h2>Social Presence</h2>

         <section class="module-intro">

             <h3>About Social Presence</h3>

             <p>
                 The Social Presence section allows users
                 to add and manage an employee's social
                 media profiles and related information.
             </p>

         </section>


         <section class="guide-content">

             <!-- Step 1 -->
             <details class="guide-step">

                 <summary>
                     <span class="step-number">1</span>
                     <span>Open Social Presence</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Click an employee and select
                         the Social Presence tab.
                     </p>

                     <p>
                         Click the Add Profile button
                         near the top-right corner
                         to add a new social media profile.
                     </p>

                     <img
                         src="../image3/social-presence-01.png"
                         alt="Open Social Presence and click Add Profile"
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
                     <span>Select a Platform</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         After clicking Add Profile,
                         the profile form appears.
                     </p>

                     <p>
                         Select a suitable social media platform
                         for the employee from the available options.
                     </p>

                     <img
                         src="../image3/social-presence-02.png"
                         alt="Select an employee social media platform"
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
                     <span>Enter Profile Details</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         Enter the employee's Profile URL
                         in the relevant field.
                     </p>

                     <p>
                         You can also enter the employee's
                         Username for the selected platform.
                         The Username field is optional.
                     </p>

                     <img
                         src="../image3/social-presence-03.png"
                         alt="Enter profile URL and optional username"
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
                     <span>Add Another Profile</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         If you want to add another social
                         media profile for the same employee,
                         click the Add another profile button.
                     </p>

                     <p>
                         Complete the platform and profile
                         details for the additional profile.
                     </p>

                     <img
                         src="../image3/social-presence-04.png"
                         alt="Add another social media profile"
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
                     <span>Save the Profile</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         After completing the required
                         profile information,
                         click the Save button
                         to save the employee's social
                         media profile details.
                     </p>

                     <img
                         src="../image3/social-presence-05.png"
                         alt="Save employee social media profiles"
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
                     <span>Confirm the Profile</span>
                 </summary>

                 <div class="step-details">

                     <p>
                         After saving successfully,
                         the added social media profile
                         will appear in the employee's
                         Social Presence section.
                     </p>

                     <img
                         src="../image3/social-presence-06.png"
                         alt="Social media profile added successfully"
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
 // Content Navigation
 // ==============================
 detailContent.addEventListener("click", function(event) {

     // ------------------------------
     // Open a Payroll Sub-Guide
     // ------------------------------
     const payrollTab = event.target.closest(
         "[data-payroll-tab]"
     );

     if (payrollTab) {

         const payrollTabName =
             payrollTab.dataset.payrollTab;


         // Only open completed guides
         if (
             payrollTabName !== "earnings" &&
             payrollTabName !== "deductions"
         ) {
             return;
         }


         // Start animation
         detailContent.classList.add("page-change");

         setTimeout(function() {

             if (payrollTabName === "earnings") {

                 showPayrollEarningsGuide();

             } else if (payrollTabName === "deductions") {

                 showPayrollDeductionsGuide();

             }


             // Finish animation
             requestAnimationFrame(function() {

                 requestAnimationFrame(function() {

                     detailContent.classList.remove(
                         "page-change"
                     );

                 });

             });

         }, 200);

         return;
     }


     // ------------------------------
     // Reference Guide Navigation
     // ------------------------------
     const referenceLink = event.target.closest(
         ".reference-guide-link"
     );

     if (referenceLink) {

         event.preventDefault();

         const currentStep = referenceLink.closest(
             ".guide-step"
         );

         const activeTab = document.querySelector(
             ".employee-detail-link.active"
         );

         const returnUrl = new URL(
             window.location.href
         );


         // Remember the current Employee Details tab
         if (activeTab) {

             returnUrl.searchParams.set(
                 "tab",
                 activeTab.dataset.employeeTab
             );

         }


         // Remember the current guide step
         if (currentStep && currentStep.id) {

             returnUrl.searchParams.set(
                 "step",
                 currentStep.id
             );

         } else {

             returnUrl.searchParams.delete("step");

         }


         // Remember Earnings or Deductions
         const payrollGuide = detailContent.querySelector(
             ".payroll-subguide"
         );

         if (payrollGuide && payrollGuide.dataset.payrollSubtab) {

             returnUrl.searchParams.set(
                 "subtab",
                 payrollGuide.dataset.payrollSubtab
             );

         } else {

             returnUrl.searchParams.delete("subtab");

         }


         // Save previous guide location
         returnUrl.searchParams.delete("reference");

         sessionStorage.setItem(
             "vauraGuideReturn",
             returnUrl.href
         );


         // Open the reference guide
         const destinationUrl = new URL(
             referenceLink.href
         );

         destinationUrl.searchParams.set(
             "reference",
             "true"
         );


         // Start page exit animation
         document.body.classList.add("page-exit");

         setTimeout(function() {

             window.location.href = destinationUrl.href;

         }, 250);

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
             detailContent.querySelectorAll(
                 ".guide-step"
             )
         );

         const currentIndex =
             allSteps.indexOf(currentStep);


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
             detailContent.querySelectorAll(
                 ".guide-step"
             )
         );

         const currentIndex =
             allSteps.indexOf(currentStep);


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

         return;
     }

 });


// ==============================
// Employee Detail Sidebar
// ==============================
detailLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Do not reload the current tab
        if (link.classList.contains("active")) {
            return;
        }


        const tabName = link.dataset.employeeTab;


        // Start animation
        detailContent.classList.add("page-change");

        setTimeout(function() {

            // Remove previous active state
            detailLinks.forEach(function(item) {

                item.classList.remove("active");

            });


            // Activate the selected tab
            link.classList.add("active");


            // Load selected tab content
            showEmployeeDetailTab(tabName);


            // Finish animation
            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    detailContent.classList.remove(
                        "page-change"
                    );

                });

            });

        }, 200);

    });

});


// ==============================
// Back Navigation
// ==============================
document.addEventListener("click", function(event) {

    const backButton = event.target.closest(
        ".employee-details-back"
    );

    if (!backButton) return;

    event.preventDefault();


    // ------------------------------
    // Back From a Payroll Sub-Guide
    // ------------------------------
    const payrollGuide = detailContent.querySelector(
        ".payroll-subguide"
    );

    if (payrollGuide) {

        // Start animation
        detailContent.classList.add("page-change");

        setTimeout(function() {

            // Return to Payroll Assignment options
            showPayrollAssignment();


            // Finish animation
            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    detailContent.classList.remove(
                        "page-change"
                    );

                });

            });

        }, 200);

        return;
    }


    // ------------------------------
    // Back To Employee Management
    // ------------------------------
    const previousPage = new URL(
        backButton.href
    );

    const urlParams = new URLSearchParams(
        window.location.search
    );


    // Return to the Add Employee guide if needed
    if (urlParams.get("from") === "add-employee") {

        previousPage.searchParams.set(
            "guide",
            "add-employee"
        );

        previousPage.searchParams.set(
            "returnTo",
            "after-employee"
        );

    }


    // Start page exit animation
    document.body.classList.add("page-exit");

    setTimeout(function() {

        window.location.href = previousPage.href;

    }, 250);

});


// ==============================
// Load Default or Return Location
// ==============================
const employeeUrlParams = new URLSearchParams(
    window.location.search
);

const requestedTab = employeeUrlParams.get(
    "tab"
);

const requestedSubtab = employeeUrlParams.get(
    "subtab"
);

const requestedStep = employeeUrlParams.get(
    "step"
);


// ------------------------------
// Restore Employee Details Tab
// ------------------------------
if (requestedTab) {

    const requestedTabLink = document.querySelector(
        `.employee-detail-link[data-employee-tab="${requestedTab}"]`
    );

    if (requestedTabLink) {

        // Remove previous active tab
        detailLinks.forEach(function(link) {

            link.classList.remove("active");

        });


        // Activate requested tab
        requestedTabLink.classList.add("active");


        // Restore Payroll sub-guide if needed
        if (
            requestedTab === "payroll-assignment" &&
            requestedSubtab === "earnings"
        ) {

            showPayrollEarningsGuide();

        } else if (
            requestedTab === "payroll-assignment" &&
            requestedSubtab === "deductions"
        ) {

            showPayrollDeductionsGuide();

        } else {

            showEmployeeDetailTab(requestedTab);

        }


        // ------------------------------
        // Restore Exact Previous Step
        // ------------------------------
        if (requestedStep) {

            setTimeout(function() {

                const step = document.getElementById(
                    requestedStep
                );

                if (step) {

                    step.setAttribute("open", "");

                    step.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }, 150);

        }

    } else {

        // Default tab if requested tab is not found
        showEmployeeDetailTab("personal-details");

    }

} else {

    // Normal page load
    showEmployeeDetailTab("personal-details");

}


// ==============================
// Return to Attendance Guide
// ==============================
function showAttendanceReturnButton() {

    const urlParams = new URLSearchParams(
        window.location.search
    );

    if (urlParams.get("from") !== "attendance") {
        return;
    }

    const returnButton = document.createElement("button");

    returnButton.className = "reference-back-button";

    returnButton.textContent = "← Back to Attendance Guide";

    document.body.appendChild(returnButton);

    returnButton.addEventListener("click", function() {

        document.body.classList.add("page-exit");

        setTimeout(function() {

            window.location.href =
                "../attendance/attendance.html?guide=manage-employee-attendance&step=employee-attendance-step-3";

        }, 250);

    });

}

showAttendanceReturnButton();