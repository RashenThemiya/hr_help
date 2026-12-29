
/* ==============================
   Leave About and Overview
============================== */

function showMobileLeaves() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Leave Module</h3>

            <p>
                The Leave module allows employees to view
                their available leave balances, apply for leave,
                track submitted leave requests and withdraw
                leave requests where applicable. Employees can
                also view their leave information using
                Requests View and Calendar View.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Leave Overview</h3>

            <p>
                Employees can access the My Leave page
                by selecting Leave from the navigation sidebar.
            </p>


            <h4>1. Leave Balance</h4>

            <p>
                Displays the employee's assigned leave
                entitlements, available leave balance
                and the number of leave days used.
            </p>

            <p>
                A circular progress indicator helps
                employees easily identify their
                remaining leave balance.
            </p>


            <h4>2. Requests View</h4>

            <p>
                Displays submitted leave requests
                along with their dates, duration,
                leave type and current status.
            </p>

            <p>
                Employees can tap an individual leave
                request to access its details.
            </p>


            <h4>3. Leave Request Filters</h4>

            <p>
                Employees can use the available filters
                to view leave requests according to
                their current status.
            </p>

            <p>
                <strong>All:</strong>
                Displays all leave requests.
            </p>

            <p>
                <strong>Pending:</strong>
                Displays leave requests awaiting approval.
            </p>

            <p>
                <strong>Approved:</strong>
                Displays approved leave requests.
            </p>

            <p>
                <strong>Rejected:</strong>
                Displays rejected leave requests.
            </p>


            <h4>4. Upcoming & Pending</h4>

            <p>
                Displays upcoming leave and pending
                leave requests.
            </p>


            <h4>5. Past</h4>

            <p>
                Displays previous leave request records,
                including withdrawn requests where applicable.
            </p>


            <h4>6. Withdrawal Status</h4>

            <p>
                Employees can identify the current
                withdrawal status of their leave requests.
            </p>

            <p>
                <strong>Withdrawal pending:</strong>
                Indicates that the withdrawal request
                is awaiting approval.
            </p>

            <p>
                <strong>Withdrawal approved:</strong>
                Indicates that the withdrawal request
                has been approved.
            </p>

            <p>
                <strong>Withdrawn:</strong>
                Indicates that the leave request
                has been withdrawn.
            </p>


            <h4>7. Calendar View</h4>

            <p>
                Employees can switch to the Calendar
                tab to view their leave information
                in a calendar layout.
            </p>


            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Leave section in
                the VAura Self Portal mobile view.
            </p>

            <div class="mobile-overview-images">

                <img src="images/leaves/leave-overview-01.png"
                     alt="Leave overview screenshot 1">

                <img src="images/leaves/leave-overview-02.png"
                     alt="Leave overview screenshot 2">

            </div>

        </section>

    `);

}


/* ==============================
   How to Apply for Leave
============================== */

function showMobileApplyLeaveGuide() {

    mobileContent.innerHTML = `
        
        <div class="guide-header">

            <div>
                <h2>How to Apply for Leave</h2>

                <p>
                    Follow these steps to submit
                    a leave request in VAura.
                </p>
            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('leaves')">
                    ← Back to Leave
                </button>

            </div>

        </div>


        <div class="guide-content mobile-leave-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the Leave Request Form
                </summary>

                <div class="step-details">

                    <p>
                        Tap the <strong>+ Apply leave</strong>
                        button.
                    </p>

                    <img src="images/leaves/apply-leave-1.png"
                         alt="Apply leave button">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Select a Leave Category
                </summary>

                <div class="step-details">

                    <p>
                        Select one of the leave categories
                        configured by your system administrator.
                    </p>

                    <img src="images/leaves/apply-leave-2.png"
                         alt="Available leave categories">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Select Leave Duration
                </summary>

                <div class="step-details">

                    <p>
                        Select your required leave duration
                        from the available options configured
                        by your system administrator.
                    </p>

                    <img src="images/leaves/apply-leave-3.png"
                         alt="Available leave duration options">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Select Leave Dates
                </summary>

                <div class="step-details">

                    <p>
                        Select your leave dates according
                        to the applicable leave policy.
                    </p>

                    <img src="images/leaves/apply-leave-4.png"
                         alt="Selecting leave dates">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    Submit the Leave Request
                </summary>

                <div class="step-details">

                    <p>
                        Enter a reason for your leave and
                        tap <strong>Send request</strong>.
                    </p>

                    <img src="images/leaves/apply-leave-5.png"
                         alt="Enter leave reason and send request">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(4)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(6)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    View the Submitted Request
                </summary>

                <div class="step-details">

                    <p>
                        Your leave request is now submitted
                        and waiting for approval.
                    </p>

                    <img src="images/leaves/apply-leave-6.png"
                         alt="Submitted leave request awaiting approval">

                    <div class="mobile-leave-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveStep(5)">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- Back to Top Button -->
            <div class="mobile-guide-back-to-top">

                <button class="step-nav-button"
                        type="button"
                        onclick="scrollToMobileGuideTop()">

                    ↑ Back to Top

                </button>

            </div>

        </div>

    `;


    document.title =
        "How to Apply for Leave | VAura Self Portal Mobile Guide";

    animateMobileContent();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Apply Leave Step Navigation
============================== */

function goToMobileLeaveStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-leave-guide .guide-step"
    );

    if (!steps[stepNumber - 1]) return;

    steps.forEach(function(step, index) { 

        step.open = index === stepNumber - 1;

    });

    steps[stepNumber - 1].scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}


/* ==============================
   Scroll to Guide Top
============================== */

function scrollToMobileGuideTop() {

    const guideContent = document.querySelector(
        "#mobileContent .guide-content"
    );

    if (guideContent) {

        guideContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}
