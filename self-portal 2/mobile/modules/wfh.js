
/* ==============================
   WFH About and Overview
============================== */

function showMobileWFH() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Work From Home Module</h3>

            <p>
                The Work From Home (WFH) module allows
                employees to submit work from home requests,
                view their upcoming WFH schedules and track
                the approval status of submitted requests.
                Employees can also view their WFH information
                using Requests View and Calendar View.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Work From Home Overview</h3>

            <p>
                Employees can access the Work from home page
                by tapping More in the bottom navigation bar
                and selecting WFH.
            </p>


            <h4>1. Upcoming WFH Summary</h4>

            <p>
                Displays the employee's upcoming approved
                work from home schedule, including the
                approved dates and number of WFH days.
            </p>

            <p>
                Employees can also view how many days
                remain until their next scheduled
                work from home period.
            </p>

            <p>
                The total number of work from home days
                for the month is also displayed.
            </p>


            <h4>2. Requests View</h4>

            <p>
                Displays submitted work from home requests
                and their current approval status.
            </p>

            <p>
                Employees can tap an individual request
                to view its detailed information.
            </p>


            <h4>3. WFH Request Filters</h4>

            <p>
                Employees can filter their WFH requests
                according to the current request status.
            </p>

            <p>
                <strong>All:</strong>
                Displays all WFH requests.
            </p>

            <p>
                <strong>Pending:</strong>
                Displays requests awaiting approval.
            </p>

            <p>
                <strong>Approved:</strong>
                Displays approved WFH requests.
            </p>

            <p>
                <strong>Rejected:</strong>
                Displays rejected WFH requests.
            </p>

            <p>
                <strong>Withdrawn:</strong>
                Displays Withdrawn WFH requests.
            </p>

            <p>
                The number of requests under each
                status is also displayed.
            </p>


            <h4>4. Calendar View</h4>

            <p>
                Calendar View displays the employee's
                work from home schedule in a monthly
                calendar layout.
            </p>

            <p>
                Different colors help employees
                identify scheduled dates.
            </p>

            <p>
                Employees can use the left and right
                arrow buttons to navigate between months.
            </p>


            <h4>5. WFH Request Details</h4>

            <p>
                When employees tap an individual WFH request,
                its detailed information appears in a panel
                at the bottom of the screen.
            </p>

            <p>
                <strong>Status:</strong>
                Displays the current approval status.
            </p>

            <p>
                <strong>Dates:</strong>
                Displays the requested work from home dates.
            </p>

            <p>
                <strong>Days:</strong>
                Displays the number of requested WFH days.
            </p>

            <p>
                <strong>Asked On:</strong>
                Displays the date on which the request
                was submitted.
            </p>

            <p>
                <strong>Where:</strong>
                Displays the requested work location.
            </p>

            <p>
                <strong>Your Reason:</strong>
                Displays the reason provided by the
                employee when submitting the request.
            </p>


            <h4>6. Approvals</h4>

            <p>
                The Approvals section displays the
                submission and approval progress
                of the selected WFH request.
            </p>

            <p>
                Employees can view the request submission
                date and the available approval information.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Work From Home module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/wfh/wfh-overview-1.png"
                    alt="WFH overview screenshot 1">

                <img src="images/wfh/wfh-overview-2.png"
                    alt="WFH overview screenshot 2">

                <img src="images/wfh/wfh-overview-3.png"
                    alt="WFH overview screenshot 3">

            </div>

        </section>

        <!-- <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>
                <li>
                    <button class="guide-link"
                            type="button"
                            onclick="showMobileApplyWFHGuide()">

                        How to Apply for WFH

                    </button>
                </li>
            </ul>

        </section> -->

    `);

}

/* ==============================
   How to Apply for WFH
============================== */

function showMobileApplyWFHGuide() {

    mobileContent.innerHTML = `
       
        <div class="guide-header">

            <div>
                <h2>How to Apply for WFH</h2>

                <p>
                    Follow these steps to submit
                    a work from home request in VAura.
                </p>
            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('wfh')">
                    ← Back to WFH
                </button>

            </div>

        </div>


        <div class="guide-content mobile-wfh-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the WFH Request Form
                </summary>

                <div class="step-details">

                    <p>
                        Tap the <strong>Request WFH</strong> button.
                    </p>

                    <img src="images/wfh/apply-wfh-1.png"
                         alt="Request WFH button">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>

            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Select WFH Dates
                </summary>

                <div class="step-details">

                    <p>
                        Select your required dates
                        from the calendar.
                    </p>

                    <img src="images/wfh/apply-wfh-2.png"
                         alt="Select WFH dates from the calendar">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>

            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Enter a Reason and Send the Request
                </summary>

                <div class="step-details">

                    <p>
                        Select a reason from the available
                        options or enter your own reason.
                        Then tap <strong>Send request</strong>.
                    </p>

                    <img src="images/wfh/apply-wfh-3.png"
                         alt="Enter WFH reason and send request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>

            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    View the Submitted Request
                </summary>

                <div class="step-details">

                    <p>
                        Your request is now submitted
                        and waiting for approval.
                    </p>

                    <img src="images/wfh/apply-wfh-4.png"
                         alt="Submitted WFH request waiting for approval">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHStep(3)">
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
        "How to Apply for WFH | VAura Self Portal Mobile Guide";

    animateMobileContent();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}

/* ==============================
   Apply WFH Step Navigation
============================== */

function goToMobileWFHStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-wfh-guide .guide-step"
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