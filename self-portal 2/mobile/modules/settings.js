
/* ==============================
   Settings About and Overview
============================== */

function showMobileSettings() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Settings Module</h3>

            <p>
                The Settings module allows employees to
                manage their password, system appearance,
                notification preferences and account settings.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Settings Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>Settings</strong>.
            </p>


            <h4>1. Profile</h4>

            <p>
                Displays your name and employee ID.
                Tap <strong>Profile</strong> to view
                your employee information.
            </p>


            <h4>2. Sign-in &amp; Security</h4>

            <p>
                <strong>Change password:</strong>
                Allows employees to update their
                account password.
            </p>


            <h4>3. Appearance</h4>

            <p>
                Employees can customize the system
                appearance using three options.
            </p>

            <p>
                <strong>Light:</strong>
                Displays the system in light mode.
            </p>

            <p>
                <strong>Dark:</strong>
                Displays the system in dark mode.
            </p>

            <p>
                <strong>Match phone:</strong>
                Matches the system appearance
                to the phone's appearance settings.
            </p>


            <h4>4. Notifications</h4>

            <p>
                Employees can manage how they
                receive notifications.
            </p>

            <p>
                <strong>Push on this phone:</strong>
                Receive alerts even when the app
                is closed, where supported.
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
                Manage which notifications you receive.
            </p>


            <h4>5. Account</h4>

            <p>
                <strong>Log out:</strong>
                Sign out of your VAura account.
            </p>

            <h4>Supporting Screenshots</h4>

            <p>Refer to the following screenshots for a visual overview of the Settings section in the VAura Self Portal mobile view.</p>

            <div class="mobile-overview-images">
                <img src="images/settings/settings-1.png" alt="Settings overview screenshot 1">
                <img src="images/settings/settings-2.png" alt="Settings overview screenshot 2">
            </div>

        </section>

    `);

}
