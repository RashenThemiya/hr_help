
/* ==============================
   Profile About and Overview
============================== */

function showMobileProfile() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Profile Module</h3>

            <p>
                The Profile module allows employees to view
                their personal, contact, employment, salary,
                leave and other work-related information
                in one place.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Profile Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>Profile</strong>.
            </p>


            <h4>1. Employee Profile Summary</h4>

            <p>
                Displays the employee's name, employee ID,
                department and current employment status.
            </p>

            <p>
                <strong>Joined:</strong>
                Joining date and employment duration.
            </p>

            <p>
                <strong>Type:</strong>
                Employment type and confirmation information.
            </p>

            <p>
                <strong>Teams:</strong>
                Assigned team information.
            </p>


            <h4>2. About You</h4>

            <p>
                <strong>Personal details:</strong>
                Full name, name with initials, preferred name,
                NIC, passport, date of birth, gender,
                marital status, nationality and religion.
            </p>

            <p>
                <strong>Contact details:</strong>
                Email, mobile number, current and permanent
                addresses, state or province, ZIP code
                and residency information.
            </p>


            <h4>3. Work</h4>

            <p>
                <strong>Job:</strong>
                Designation, department, work location
                and current role information.
            </p>

            <p>
                <strong>Employment:</strong>
                Employee ID, employment type, status,
                hire date, start date, confirmation date,
                resignation date and work location.
            </p>

            <p>
                <strong>Teams:</strong>
                Opens the My Team page to view
                assigned teams and team members.
            </p>

            <p>
                <strong>Performance &amp; promotions:</strong>
                Performance reviews, results and
                promotion information.
            </p>


            <h4>4. Pay &amp; Time Off</h4>

            <p>
                <strong>Bank account:</strong>
                View and update bank account details.
            </p>

            <p>
                <strong>Salary set-up:</strong>
                View salary configuration information.
            </p>

            <p>
                <strong>Leave policies:</strong>
                View assigned leave policies.
            </p>

            <p>
                <strong>Work from home:</strong>
                View assigned work from home arrangements.
            </p>


            <h4>5. Things You Have</h4>

            <p>
                <strong>Company assets:</strong>
                View company assets assigned to you.
            </p>


            <p class="notification-note">
                <strong>Note:</strong>
                Employees can only update their bank account
                details from the Profile page.
                If any other information is incorrect,
                contact HR to update it.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Profile module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/profile/profile-overview-1.png"
                    alt="Profile overview screenshot 1">

                <img src="images/profile/profile-overview-2.png"
                    alt="Profile overview screenshot 2">

                <img src="images/profile/profile-overview-3.png"
                    alt="Profile overview screenshot 3">

            </div>

        </section>

    `);

}
