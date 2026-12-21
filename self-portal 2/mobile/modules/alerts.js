
/* ==============================
   Alerts About and Overview
============================== */

function showMobileAlerts() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Alerts Module</h3>

            <p>
                The Alerts module allows employees to receive
                and view notifications about requests,
                performance, payroll, announcements
                and other system activities.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Alerts Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>Alerts</strong>.
                Employees can also use the notification
                bell icon in the top header.
            </p>


            <h4>1. Notification Summary</h4>

            <p>
                <strong>Unread:</strong>
                Number of unread notifications.
            </p>

            <p>
                <strong>Need you:</strong>
                Number of notifications requiring
                your attention.
            </p>


            <h4>2. Notification Filters</h4>

            <p>
                Swipe horizontally across the filters
                to access the available categories.
            </p>

            <p>
                <strong>All:</strong>
                View all active notifications.
            </p>

            <p>
                <strong>Unread:</strong>
                View unread notifications.
            </p>

            <p>
                <strong>Requests:</strong>
                View request-related notifications.
            </p>

            <p>
                <strong>Performance:</strong>
                View performance cycle, evaluation
                and result notifications.
            </p>

            <p>
                <strong>Payroll:</strong>
                View payroll-related notifications.
            </p>

            <p>
                <strong>Celebrations:</strong>
                View celebration-related notifications.
            </p>

            <p>
                <strong>Announcements:</strong>
                View announcements.
            </p>

            <p>
                <strong>System:</strong>
                View system-related notifications.
            </p>

            <p>
                <strong>Archived:</strong>
                View archived notifications.
            </p>


            <h4>3. Notification Records</h4>

            <p>
                Notifications are grouped by date,
                such as Today, Yesterday and Last 7 Days.
            </p>

            <p>
                Each notification displays its title,
                description and received time.
            </p>

            <p>
                A colored dot identifies unread
                notifications.
            </p>

            <p>
                The <strong>Important</strong> label
                highlights important notifications.
            </p>


            <h4>4. Mark All Read</h4>

            <p>
                Tap <strong>Mark all read</strong>
                to mark all unread notifications as read.
            </p>


            <h4>5. Archive Notifications</h4>

            <p>
                Swipe a notification to the left
                to archive it.
            </p>

            <p>
                Select <strong>Archived</strong>
                to view archived notifications.
            </p>


            <h4>6. Notification Settings</h4>

            <p>
                Tap the settings icon next to the
                Notifications heading to access
                the notification settings.
            </p>

            <p>
                <strong>Push on this phone:</strong>
                Manage push notifications where supported.
            </p>

            <p>
                <strong>Live updates:</strong>
                Receive new notifications without refreshing.
            </p>

            <p>
                <strong>Sound:</strong>
                Play a sound when a notification arrives.
            </p>

            <p>
                <strong>What you get notified about:</strong>
                Manage notification preferences.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Alerts module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/alerts/alerts-overview-1.png"
                    alt="Alerts overview screenshot 1">

                <img src="images/alerts/alerts-overview-2.png"
                    alt="Alerts overview screenshot 2">

                <img src="images/alerts/alerts-overview-3.png"
                    alt="Alerts overview screenshot 3">

            </div>

        </section>

    `);

}
