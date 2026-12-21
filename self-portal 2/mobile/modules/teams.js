
/* ==============================
   My Teams About and Overview
============================== */

function showMobileTeams() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the My Teams Module</h3>

            <p>
                The My Teams module allows employees to view
                their assigned teams and team member information.
                Lead Employees can also view team attendance
                and manage leave and WFH requests.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>My Teams Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>My Teams</strong>.
            </p>


            <h4>1. Member View</h4>

            <p>
                Displays the teams assigned to the employee,
                team information and team members.
            </p>

            <p>
                Employees can select a team to view
                its members.
            </p>


            <h4>2. Team Members</h4>

            <p>
                Displays team member names, designations
                and current employment status.
            </p>

            <p>
                Use the search bar to find a team member.
            </p>

            <p>
                Tap a team member to view their
                available employee and team information.
            </p>


            <h4>3. Lead View</h4>

            <p class="notification-note">
                <strong>Note:</strong>
                The Lead section is only available
                to Lead Employees.
            </p>

            <p>
                Tap <strong>Lead</strong> to access
                the Team Lead Panel.
            </p>

            <p>
                This panel displays the teams you lead
                and provides the following tabs:
            </p>

            <p>
                <strong>Members:</strong>
                View team members and their information.
            </p>

            <p>
                <strong>Attendance:</strong>
                View team members' attendance records.
            </p>

            <p>
                <strong>Leave:</strong>
                View and manage team leave requests.
            </p>

            <p>
                <strong>WFH:</strong>
                View and manage team work from home requests.
            </p>

            <p>
                <strong>Claims:</strong>
                View and manage team reimbursement requests.
            </p>


            <h4>4. Team Attendance</h4>

            <p>
                Displays individual attendance records,
                assigned shifts, attendance status
                and recorded working hours.
            </p>


            <h4>5. Team Leave Requests</h4>

            <p>
                Displays team members' leave requests,
                leave types, requested dates, duration
                and approval status.
            </p>

            <p>
                Lead Employees can review request details
                and approve or reject requests assigned
                to them for approval.
            </p>


            <h4>6. Team WFH Requests</h4>

            <p>
                Displays team members' work from home
                requests, requested dates, work location
                and approval status.
            </p>

            <p>
                Lead Employees can review, approve
                or reject requests assigned to them
                for approval.
            </p>

            <h4>7. Team Claims Requests</h4>

            <p>
                Displays reimbursement claims submitted
                by team members and their current status.
            </p>

            <p>
                Lead Employees can review reimbersment details
                and approve or reject requests assigned
                to them for approval.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the My Teams module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/teams/teams-overview-1.png"
                    alt="My Teams overview screenshot 1">

                <img src="images/teams/teams-overview-2.png"
                    alt="My Teams overview screenshot 2">

                <img src="images/teams/teams-overview-3.png"
                    alt="My Teams overview screenshot 3">

                <img src="images/teams/teams-overview-4.png"
                    alt="My Teams overview screenshot 4">

                <img src="images/teams/teams-overview-5.png"
                    alt="My Teams overview screenshot 5">

                <img src="images/teams/teams-overview-6.png"
                    alt="My Teams overview screenshot 6">

            </div>

        </section>

    `);

}
