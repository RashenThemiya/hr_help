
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

/* ==============================
   How to Change Password Guide
============================== */

function showMobileChangePasswordGuide() {

    mobileContent.innerHTML = `

        <section class="mobile-guide-page mobile-change-password-guide">

            <!-- Guide Header -->
            <div class="guide-header">

                <div>
                    <h2>How to Change Password</h2>

                    <p>
                        Follow these steps to change your Self Portal password.
                    </p>
                </div>

                <div class="mobile-guide-header-actions">

                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('settings')">
                        ← Back to Settings
                    </button>

                </div>

            </div>


            <!-- Guide Steps -->
            <div class="guide-content">

                <div class="guide-steps">

                    <!-- Step 1 -->
                    <details class="guide-step" open>

                        <summary>
                            <span class="step-number">1</span>
                            Open Change Password
                        </summary>

                        <div class="step-details">

                            <p>
                                First, click the Change Password button
                                to open the password change section.
                            </p>

                            <img src="images/settings/change-password-1.png"
                                 alt="Click the Change Password button">

                            <div class="mobile-step-nav first-step-nav">

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileChangePasswordStep(2)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 2 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">2</span>
                            Enter Your Password Details
                        </summary>

                        <div class="step-details">

                            <p>
                                Enter your current password, your new
                                password, and re-enter your new password
                                in the last field to confirm it.
                            </p>

                            <img src="images/settings/change-password-2.png"
                                 alt="Enter current and new passwords">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileChangePasswordStep(1)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileChangePasswordStep(3)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 3 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">3</span>
                            Change Your Password
                        </summary>

                        <div class="step-details">

                            <p>
                                After entering all the required details,
                                click the Change Password button to
                                update your password.
                            </p>

                            <img src="images/settings/change-password-3.png"
                                 alt="Click Change Password to update your password">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileChangePasswordStep(2)">
                                    ← Back
                                </button>

                            </div>

                        </div>

                    </details>

                </div>

            </div>


            <div class="mobile-guide-back-to-top"
                 onclick="scrollToMobileGuideTop()">
                ↑
            </div>

            <div class="mobile-guide-bottom-space"></div>

        </section>

    `;


    document.title =
        "How to Change Password | VAura Self Portal Mobile Guide";

    highlightMobileModule("settings");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Change Password Step Navigation
============================== */

function goToMobileChangePasswordStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-change-password-guide .guide-step"
    );

    if (stepNumber < 1 || stepNumber > steps.length) {
        return;
    }

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    const targetStep = steps[stepNumber - 1];

    targetStep.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ==============================
   How to View Company Videos and Show Them on Home
============================== */

function showMobileCompanyVideosGuide() {

    mobileContent.innerHTML = `

        <section class="mobile-guide-page mobile-company-videos-guide">

            <!-- Guide Header -->
            <div class="guide-header">

                <div>
                    <h2>How to View Company Videos and Show Them on Home</h2>

                    <p>
                        Follow these steps to view company videos and
                        choose which videos appear on your Home page.
                    </p>
                </div>

                <div class="mobile-guide-header-actions">

                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('settings')">
                        ← Back to Settings
                    </button>

                </div>

            </div>


            <!-- Guide Steps -->
            <div class="guide-content">

                <div class="guide-steps">

                    <!-- Step 1 -->
                    <details class="guide-step" open>

                        <summary>
                            <span class="step-number">1</span>
                            Open Company Videos
                        </summary>

                        <div class="step-details">

                            <p>
                                First, click the Company Videos button
                                to open the available company videos.
                            </p>

                            <img src="images/settings/company-videos-1.png"
                                 alt="Click the Company Videos button">

                            <div class="mobile-step-nav first-step-nav">

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileCompanyVideosStep(2)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 2 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">2</span>
                            Select Videos to Show on Home
                        </summary>

                        <div class="step-details">

                            <p>
                                To display company videos on your Home page,
                                keep the checkbox selected. Then, click each
                                video you want to display on the Home page.
                            </p>

                            <img src="images/settings/company-videos-2.png"
                                 alt="Select company videos to display on Home">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileCompanyVideosStep(1)">
                                    ← Back
                                </button>

                            </div>

                        </div>

                    </details>

                </div>

            </div>


            <div class="mobile-guide-back-to-top"
                 onclick="scrollToMobileGuideTop()">
                ↑
            </div>

            <div class="mobile-guide-bottom-space"></div>

        </section>

    `;


    document.title =
        "How to View Company Videos and Show Them on Home | VAura Self Portal Mobile Guide";

    highlightMobileModule("settings");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Company Videos Step Navigation
============================== */

function goToMobileCompanyVideosStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-company-videos-guide .guide-step"
    );

    if (stepNumber < 1 || stepNumber > steps.length) {
        return;
    }

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    const targetStep = steps[stepNumber - 1];

    targetStep.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ==============================
   How to Push Notifications to Your Phone
============================== */

function showMobilePhoneNotificationsGuide() {

    mobileContent.innerHTML = `

        <section class="mobile-guide-page mobile-phone-notifications-guide">

            <!-- Guide Header -->
            <div class="guide-header">

                <div>
                    <h2>How to Push Notifications to Your Phone</h2>

                    <p>
                        Follow these steps to enable phone notifications
                        and configure your notification preferences.
                    </p>
                </div>

                <div class="mobile-guide-header-actions">

                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('settings')">
                        ← Back to Settings
                    </button>

                </div>

            </div>


            <!-- Guide Steps -->
            <div class="guide-content">

                <div class="guide-steps">

                    <!-- Step 1 -->
                    <details class="guide-step" open>

                        <summary>
                            <span class="step-number">1</span>
                            Enable Phone Notifications
                        </summary>

                        <div class="step-details">

                            <p>
                                First, keep the Push on this Phone checkbox
                                selected. Then, click the Send a Test
                                Notification button to test the notification
                                on your phone.
                            </p>

                            <img src="images/settings/phone-notifications-1.png"
                                 alt="Enable phone notifications and send a test notification">

                            <div class="mobile-step-nav first-step-nav">

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(2)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 2 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">2</span>
                            Enable Live Updates and Sounds
                        </summary>

                        <div class="step-details">

                            <p>
                                You can also enable Live Updates and Sounds
                                to receive live notification updates and
                                notification sounds.
                            </p>

                            <img src="images/settings/phone-notifications-2.png"
                                 alt="Enable live updates and sounds">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(1)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(3)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 3 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">3</span>
                            Open Additional Notification Settings
                        </summary>

                        <div class="step-details">

                            <p>
                                If you want to configure additional
                                notification settings, click the
                                What You Get Notified About option.
                            </p>

                            <img src="images/settings/phone-notifications-3.png"
                                 alt="Open What You Get Notified About">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(2)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(4)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 4 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">4</span>
                            Configure and Save Notification Settings
                        </summary>

                        <div class="step-details">

                            <p>
                                After opening this option, you will see a
                                settings form. Scroll down and configure
                                your notification preferences. Once you
                                have finished, click the Done button to
                                save your settings.
                            </p>

                            <img src="images/settings/phone-notifications-4.png"
                                 alt="Configure notification preferences and click Done">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobilePhoneNotificationsStep(3)">
                                    ← Back
                                </button>

                            </div>

                        </div>

                    </details>

                </div>

            </div>


            <div class="mobile-guide-back-to-top"
                 onclick="scrollToMobileGuideTop()">
                ↑
            </div>

            <div class="mobile-guide-bottom-space"></div>

        </section>

    `;


    document.title =
        "How to Push Notifications to Your Phone | VAura Self Portal Mobile Guide";

    highlightMobileModule("settings");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Phone Notifications Step Navigation
============================== */

function goToMobilePhoneNotificationsStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-phone-notifications-guide .guide-step"
    );

    if (stepNumber < 1 || stepNumber > steps.length) {
        return;
    }

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    const targetStep = steps[stepNumber - 1];

    targetStep.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
