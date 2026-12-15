
/* ==============================
   Dashboard About and Overview
============================== */

function showMobileDashboard() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Dashboard</h3>

            <p>
                The Dashboard is the main page of the Self Portal.
                It provides employees with a quick overview of their
                daily work status, leave balance, attendance,
                pending requests and upcoming activities.
                Employees can also access frequently used
                features through Quick Actions.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Dashboard Overview</h3>

            <p>
                The Dashboard contains the following sections,
                which help employees easily access their
                information and daily activities.
            </p>


            <h4>1. Employee Header</h4>

            <p>
                Displays the employee's name and greeting.
                Employees can also access notifications,
                their profile and change the system appearance.
            </p>


            <h4>2. Pending Team Requests</h4>

            <p>
                Employees with approval responsibilities can view
                pending leave, WFH and claims requests
                submitted by their team members.
            </p>

            <p>
                The <strong>Review All</strong> button allows
                them to access pending team requests.
            </p>


            <h4>3. Today's Status</h4>

            <p>
                Displays the employee's current daily status
                and assigned work shift.
            </p>


            <h4>4. Team Status</h4>

            <p>
                Displays team members and their current
                attendance status for employees with
                the relevant access.
            </p>

            <p>
                Team members are summarized under
                <strong>In Office</strong>,
                <strong>WFH</strong>,
                <strong>On Leave</strong> and
                <strong>Not In</strong>.
            </p>


            <h4>5. Employee Summary</h4>

            <p>
                <strong>Leave Balance:</strong>
                Displays the remaining leave days.
            </p>

            <p>
                <strong>This Month:</strong>
                Displays the employee's monthly
                attendance percentage.
            </p>

            <p>
                <strong>My Requests:</strong>
                Displays the number of pending
                personal requests.
            </p>


            <h4>6. Quick Actions</h4>

            <p>
                Quick Actions provide easy access to
                frequently used features directly
                from the Dashboard.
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
                Submit a reimbursement request.
            </p>

            <p>
                <strong>Payslip:</strong>
                Access employee payslip information.
            </p>


            <h4>7. Upcoming</h4>

            <p>
                Displays upcoming activities,
                such as leave and work from home requests.
            </p>

        </section>

    `);

}
