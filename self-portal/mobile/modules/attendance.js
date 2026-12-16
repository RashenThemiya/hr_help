
/* ==============================
   Attendance About and Overview
============================== */

function showMobileAttendance() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Attendance Module</h3>

            <p>
                The Attendance module allows employees to view
                their daily and monthly attendance records,
                assigned shift, attendance status and total
                worked hours. Employees can view their attendance
                records using Calendar View or List View.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Attendance Overview</h3>

            <p>
                Employees can access the My Attendance page
                by tapping Attendance in the bottom navigation bar.
            </p>


            <h4>1. Today's Attendance Status</h4>

            <p>
                Displays the employee's attendance status
                for the current day, along with the
                assigned work shift.
            </p>


            <h4>2. Month Selection</h4>

            <p>
                Employees can select a month to view
                its attendance records.
            </p>

            <p>
                The left and right arrow buttons allow
                employees to navigate between months.
            </p>


            <h4>3. Attendance Summary</h4>

            <p>
                Displays a summary of the employee's
                attendance for the selected month.
            </p>

            <p>
                <strong>Present:</strong>
                Displays the number of present days.
            </p>

            <p>
                <strong>Absent:</strong>
                Displays the number of absent days.
            </p>

            <p>
                <strong>Leave:</strong>
                Displays the number of leave days.
            </p>

            <p>
                <strong>Worked Hours:</strong>
                Displays the total recorded working time
                for the selected month.
            </p>


            <h4>4. Calendar View</h4>

            <p>
                Calendar View displays attendance records
                in a monthly calendar. Different colors
                are used to identify attendance statuses
                easily.
            </p>

           <p>
                The following attendance statuses are
                identified using different colors:
            </p>

            <div class="attendance-status-list">

                <p class="attendance-status-item">
                    <span class="attendance-dot present-dot"></span>
                    <strong>Present</strong>
                </p>

                <p class="attendance-status-item">
                    <span class="attendance-dot late-dot"></span>
                    <strong>Late</strong>
                </p>

                <p class="attendance-status-item">
                    <span class="attendance-dot wfh-dot"></span>
                    <strong>WFH</strong>
                </p>

                <p class="attendance-status-item">
                    <span class="attendance-dot absent-dot"></span>
                    <strong>Absent</strong>
                </p>

                <p class="attendance-status-item">
                    <span class="attendance-dot leave-dot"></span>
                    <strong>Leave</strong>
                </p>

                <p class="attendance-status-item">
                    <span class="attendance-dot holiday-dot"></span>
                    <strong>Holiday</strong>
                </p>

            </div>
            
                <h4>5. List View</h4>

                <p>
                    List View displays individual attendance
                    records grouped by week.
                </p>

                <p>
                    Employees can view the date, attendance
                    status and recorded working time.
                </p>

                <p>
                    The total worked hours for each week
                    are also displayed.
                </p>

                <!-- Supporting Screenshots -->

                <h4>Supporting Screenshots</h4>

                <p>
                    Refer to the following screenshots for a
                    visual overview of the Attendance module.
                </p>

                <div class="mobile-overview-images">

                    <img src="images/attendance/attendance-overview-1.png"
                        alt="Attendance overview screenshot 1">

                    <img src="images/attendance/attendance-overview-2.png"
                        alt="Attendance overview screenshot 2">

                    <img src="images/attendance/attendance-overview-3.png"
                        alt="Attendance overview screenshot 3">

                </div>

        </section>

    `);

}
