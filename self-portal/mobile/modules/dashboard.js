
/* ==============================
   Dashboard About and Overview
============================== */

function showMobileDashboard() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Dashboard</h3>

            <p>
                The Dashboard provides a quick overview
                of your daily attendance, leave balance,
                pending requests and upcoming activities.
                You can also access frequently used
                features through Quick Actions.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Dashboard Overview</h3>


            <h4>1. Employee Header</h4>

            <p>
                Displays your name and greeting.
                You can access notifications, your profile
                and change the system appearance.
            </p>


            <h4>2. Pending Team Requests</h4>

            <p class="notification-note">
                <strong>Note:</strong>
                This section is available to Lead Employees
                with approval responsibilities.
            </p>

            <p>
                Displays the number of team requests
                waiting for your approval.
            </p>

            <p>
                <strong>Leave:</strong>
                Pending team leave requests.
            </p>

            <p>
                <strong>WFH:</strong>
                Pending work from home requests.
            </p>

            <p>
                <strong>Claims:</strong>
                Pending reimbursement requests.
            </p>

            <p>
                Requests are displayed under
                <strong>Soonest first</strong>.
                Tap <strong>Review all</strong> to
                access pending requests.
            </p>


            <h4>3. Today's Status</h4>

            <p>
                Displays today's date, your current
                attendance status and assigned shift.
            </p>


            <h4>4. Team Status</h4>

            <p class="notification-note">
                <strong>Note:</strong>
                This section is available to Lead Employees.
            </p>

            <p>
                Displays team members and their
                daily attendance status.
            </p>

            <p>
                <strong>In Office:</strong>
                Employees working in the office.
            </p>

            <p>
                <strong>WFH:</strong>
                Employees working from home.
            </p>

            <p>
                <strong>On Leave:</strong>
                Employees on leave.
            </p>

            <p>
                <strong>Not In:</strong>
                Employees shown as not in attendance.
            </p>


            <h4>5. Employee Summary</h4>

            <p>
                <strong>Leave Balance:</strong>
                Remaining leave days.
            </p>

            <p>
                <strong>This Month:</strong>
                Monthly attendance percentage.
            </p>

            <p>
                <strong>My Requests:</strong>
                Number of pending personal requests.
            </p>


            <h4>6. Quick Actions</h4>

            <p>
                Quickly access frequently used features
                directly from the Dashboard.
            </p>

            <p>
                <strong>Apply leave:</strong>
                Submit a leave request.
            </p>

            <p>
                <strong>WFH request:</strong>
                Submit a work from home request.
            </p>

            <p>
                <strong>Reimburse:</strong>
                Submit a reimbursement claim.
            </p>

            <p>
                <strong>Payslip:</strong>
                Access your payslip information.
            </p>


            <h4>7. Upcoming</h4>

            <p>
                Displays upcoming leave and work from home
                requests, including their dates and
                current approval status.
            </p>

            <div class="mobile-overview-images">
                 
                <h4>Supporting Screenshots</h4>

                <p>
                    Refer to the following screenshots for a
                    visual overview of the Dashboard.
                </p>

                <img src="images/dashboard/dashboard-overview-1.png"
                    alt="Dashboard overview screenshot 1">

                <img src="images/dashboard/dashboard-overview-2.png"
                    alt="Dashboard overview screenshot 2">

                <img src="images/dashboard/dashboard-overview-3.png"
                    alt="Dashboard overview screenshot 3">

            </div>

        </section>
    `);

}
