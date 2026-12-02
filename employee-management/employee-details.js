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
                            src="/image3/personal-details-01.png"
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
                            src="/image3/personal-details-02.png"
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
                            src="/image3/personal-details-03.png"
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
                            src="/image3/personal-details-04.png"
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
                            src="/image3/personal-details-05.png"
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
                            src="/image3/personal-details-06.png"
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
                            src="/image3/employment-details-01.png"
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
                            src="/image3/employment-details-02.png"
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
                            src="/image3/employment-details-03.png"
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
                            src="/image3/employment-details-04.png"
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
                            src="/image3/employment-details-05.png"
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
                            src="/image3/employment-details-06.png"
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
                            src="/image3/job-assignment-01.png"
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
                <details class="guide-step">

                    <summary>
                        <span class="step-number">2</span>
                        <span>Edit Department and Shift Assignment</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            To edit the department assignment,
                            click the edit button.
                        </p>

                        <p>
                            Select the required Department
                            and Working Shift from the available options.
                        </p>

                        <p>
                            Departments and working shifts must first be created
                            in Settings before they appear here.
                        </p>

                        <p>
                            If they have not been created yet,
                            use the guides below.
                        </p>

                        <p>
                            After making the changes,
                            click the Save button.
                        </p>

                        <div class="job-guide-links">

                             <a
                                    href="/settings/settings.html?module=departments"
                                    class="guide-link"
                                >
                                    Department Guide
                             </a>

                            <a
                                href="/settings/settings.html?module=shifts"
                                class="guide-link"
                            >
                                Shifts Guide
                            </a>

                        </div>

                        
                        <img
                            src="/image3/job-assignment-02.png"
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
                            src="/image3/job-assignment-03.png"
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
                <details class="guide-step">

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

                        <p>
                            If you need help creating a team,
                            use the Team Guide below.
                        </p>

                        
                        <p>
                            Select the required team,
                            enter the Start Date,
                            and click the Assign button.
                        </p>

                        <div class="job-guide-links">

                               <a
                                    href="/settings/settings.html?module=departments&guide=create-teams"
                                    class="guide-link"
                                >
                                    Team Guide
                                </a>


                        </div>

                      

                        <img
                            src="/image3/job-assignment-04.png"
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
                            src="/image3/job-assignment-05.png"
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
                <details class="guide-step">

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
                            If you need help creating a designation,
                            use the Designation Guide below.
                        </p>

                        <p>
                            Enter the required Start Date.
                            The End Date is optional.
                        
                            After completing the details,
                            click the Save button.
                        </p>


                        <div class="job-guide-links">

                             <a
                                    href="/settings/settings.html?module=designations&guide=add-designation"
                                    class="guide-link"
                                >
                                    Designation Guide
                             </a>

                        </div>

                       
                        <img
                            src="/image3/job-assignment-06.png"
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
                            src="/image3/job-assignment-07.png"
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
                            src="/image3/leave-policy-01.png"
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
                            src="/image3/leave-policy-02.png"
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
                <details class="guide-step">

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

                        <p>
                            If you need help creating a leave policy,
                            use the Leave Policy Guide below.
                        </p>

                        <div class="job-guide-links">

                            <a
                                href="/settings/settings.html?module=leave-policies"
                                class="guide-link"
                            >
                                Leave Policy Guide
                            </a>

                        </div>

                        <p>
                            When you select a leave policy,
                            a summary of that policy will appear below.
                        </p>

                        <img
                            src="/image3/leave-policy-03.png"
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
                            src="/image3/leave-policy-04.png"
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
                            src="/image3/leave-policy-05.png"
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
                    This section contains Work From Home
                    information related to the employee.
                </p>

            </section>

            <p class="guide-placeholder">
                Work From Home guide steps will be added here.
            </p>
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

        detailContent.innerHTML = `
            <h2>Bank Details</h2>

            <section class="module-intro">

                <h3>About Bank Details</h3>

                <p>
                    This section is used to manage
                    the employee's bank information.
                </p>

            </section>

            <p class="guide-placeholder">
                Bank Details guide steps will be added here.
            </p>
        `;


    // ------------------------------
    // Asset Assignment
    // ------------------------------
    } else if (tabName === "asset-assignment") {

        detailContent.innerHTML = `
            <h2>Asset Assignment</h2>

            <section class="module-intro">

                <h3>About Asset Assignment</h3>

                <p>
                    This section is used to view and manage
                    company assets assigned to the employee.
                </p>

            </section>

            <p class="guide-placeholder">
                Asset Assignment guide steps will be added here.
            </p>
        `;


    // ------------------------------
    // Social Presence
    // ------------------------------
    } else if (tabName === "social-presence") {

        detailContent.innerHTML = `
            <h2>Social Presence</h2>

            <section class="module-intro">

                <h3>About Social Presence</h3>

                <p>
                    This section contains available
                    social and digital presence information
                    for the employee.
                </p>

            </section>

            <p class="guide-placeholder">
                Social Presence guide steps will be added here.
            </p>
        `;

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

                <button class="employee-payroll-option">
                    Earnings
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Deductions
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Currency
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Monthly Tax
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Special Earning Tax
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Statutory Contribution
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    No-Pay
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Overtime
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Delay & Late Penalties
                    <span>›</span>
                </button>

                <button class="employee-payroll-option">
                    Early Leave Penalties
                    <span>›</span>
                </button>

            </div>

        </section>
    `;

}


// ==============================
// Guide Step Navigation
// ==============================
detailContent.addEventListener("click", function(event) {

    // ------------------------------
    // Next Step
    // ------------------------------
    const nextButton = event.target.closest(".next-step");

    if (nextButton) {

        const currentStep = nextButton.closest(".guide-step");

        const allSteps = Array.from(
            detailContent.querySelectorAll(".guide-step")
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


    // ------------------------------
    // Previous Step
    // ------------------------------
    const prevButton = event.target.closest(".prev-step");

    if (prevButton) {

        const currentStep = prevButton.closest(".guide-step");

        const allSteps = Array.from(
            detailContent.querySelectorAll(".guide-step")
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

    }

});


// ==============================
// Employee Detail Sidebar
// ==============================
detailLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Do not reload current tab
        if (link.classList.contains("active")) {
            return;
        }


        const tabName = link.dataset.employeeTab;


        // Start animation
        detailContent.classList.add("page-change");


        setTimeout(function() {

            // Remove active state
            detailLinks.forEach(function(item) {
                item.classList.remove("active");
            });


            // Select clicked tab
            link.classList.add("active");


            // Load tab content
            showEmployeeDetailTab(tabName);


            // Fade new content in
            requestAnimationFrame(function() {

                requestAnimationFrame(function() {
                    detailContent.classList.remove("page-change");
                });

            });

        }, 200);

    });

});


// ==============================
// Back Page Animation
// ==============================
document.addEventListener("click", function(event) {

    const backButton = event.target.closest(
        ".employee-details-back"
    );

    if (!backButton) return;


    event.preventDefault();


    const previousPage = backButton.href;


    document.body.classList.add("page-exit");


    setTimeout(function() {

        window.location.href = previousPage;

    }, 250);

});


// ==============================
// Default Tab
// ==============================
showEmployeeDetailTab("personal-details");