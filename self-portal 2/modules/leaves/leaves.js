/* ==============================
   My Leaves Elements
============================== */

const leavesContent = document.querySelector(
    ".self-portal-content"
);

const leavesMainContent = leavesContent.innerHTML;


/* ==============================
   Show My Leaves Main Page
============================== */

function showLeaves() {

    leavesContent.innerHTML = leavesMainContent;

    leavesContent.scrollTop = 0;

}


/* ==============================
   How to Apply for Leave
============================== */

function showApplyLeaveGuide() {

    leavesContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Apply for Leave</h2>

                <p>
                    Follow these steps to apply for
                    leave through the VAura Self Portal.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-leaves"
            >
                ← Back to Leaves
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Click Apply Leave</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the <strong>Apply Leave</strong> button
                        in the top-right corner of the Leave Dashboard
                        to open the leave application form.
                    </p>

                    <img
                        src="../../images/leaves/apply-leave-01.png"
                        alt="Click the Apply Leave button"
                    >

                    <div class="step-navigation first-step-nav">

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    <span>View the Leave Application Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Apply Leave, the system
                        displays the leave application form.
                    </p>

                    <img
                        src="../../images/leaves/apply-leave-02.png"
                        alt="Leave application form"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    <span>Select Leave Policy and Leave Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the appropriate <strong>Leave Policy</strong>
                        and <strong>Leave Type</strong>.
                    </p>

                    <p>
                        You can also view the number of remaining
                        leave days for the selected leave policy.
                    </p>

                    <img
                        src="../../images/leaves/apply-leave-03.png"
                        alt="Select leave policy and leave type"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    <span>Select the Leave Dates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the <strong>Start Date</strong>
                        and <strong>End Date</strong> for your leave.
                    </p>

                    <p>
                        <strong>
                            Note: Under the five-day monthly leave limit,
                            you can apply for a maximum of five leave
                            days per month.
                        </strong>
                    </p>

                    <img
                        src="../../images/leaves/apply-leave-04.png"
                        alt="Select leave start and end dates"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    <span>Enter the Reason and Submit</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the reason for applying for leave
                        in the relevant field.
                    </p>

                    <p>
                        After completing the required fields,
                        click <strong>Submit Request</strong>.
                    </p>

                    <img
                        src="../../images/leaves/apply-leave-05.png"
                        alt="Enter the leave reason and submit the request"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                        <button class="step-nav-button next-step">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    <span>View the Submitted Leave Request</span>
                </summary>

                <div class="step-details">

                    <p>
                        Once successfully submitted, your leave
                        request will appear in the Leave Requests
                        section.
                    </p>

                    <p>
                        The request will remain pending until
                        the required approval process is completed.
                    </p>

                   

                    <img
                        src="../../images/leaves/apply-leave-06.png"
                        alt="Successfully submitted leave request"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>

        </section>
    `;

    leavesContent.scrollTop = 0;

}

/* ==============================
   How to Withdraw Leave
============================== */

function showWithdrawLeaveGuide() {

    leavesContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Withdraw Leave</h2>

                <p>
                    Follow the relevant withdrawal method
                    depending on your leave approval status.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-leaves"
            >
                ← Back to Leaves
            </button>

        </div>


        <!-- Before You Begin -->
        <section class="module-intro">

            <h3>Before You Begin</h3>

            <p>
                The leave withdrawal process depends on
                whether your leave request has already
                been approved.
            </p>

        </section>


        <!-- Withdrawal Guide -->
        <section class="guide-content withdraw-guide">

            <!-- Main Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Withdraw Leave Before Approval</span>
                </summary>

                <div class="step-details">

                    <p>
                        If your leave request has not yet
                        been approved, click the
                        <strong>Withdraw</strong> button.
                    </p>

                    <p>
                        Your leave request will be
                        withdrawn immediately.
                    </p>

                    <img
                        src="../../images/leaves/withdraw-leave-01.png"
                        alt="Withdraw a leave request before approval"
                    >

                </div>

            </details>


            <!-- Main Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    <span>Withdraw Leave After Approval</span>
                </summary>

                <div class="step-details">

                    <p>
                        If your leave request has already
                        been approved, you must submit a
                        withdrawal request by following
                        the steps below.
                    </p>


                    <!-- Sub-Steps -->
                    <div class="withdraw-sub-steps">

                        <!-- Step 2.1 -->
                        <details class="guide-step withdraw-sub-step">

                            <summary>
                                <span class="step-number">2.1</span>
                                <span>Click Request Withdrawal</span>
                            </summary>

                            <div class="step-details">

                                <p>
                                    Click the
                                    <strong>Request Withdrawal</strong>
                                    button next to your approved
                                    leave request.
                                </p>

                                <img
                                    src="../../images/leaves/withdraw-leave-02-01.png"
                                    alt="Click Request Withdrawal for approved leave"
                                >

                                <div class="step-navigation first-step-nav">

                                    <button class="step-nav-button next-step">
                                        Next →
                                    </button>

                                </div>

                            </div>

                        </details>


                        <!-- Step 2.2 -->
                        <details class="guide-step withdraw-sub-step">

                            <summary>
                                <span class="step-number">2.2</span>
                                <span>Complete the Withdrawal Form</span>
                            </summary>

                            <div class="step-details">

                                <p>
                                    After clicking Request Withdrawal,
                                    the system displays the leave
                                    withdrawal form.
                                </p>

                                <p>
                                    Review the withdrawal details
                                    displayed in the form.
                                </p>

                                <p>
                                    Select the date from which you
                                    want to withdraw your leave using
                                    the <strong>Withdraw From</strong>
                                    field.
                                </p>

                                <p>
                                    <strong>
                                        Note: This field is optional.
                                        Leave the date blank to withdraw
                                        every upcoming leave day.
                                    </strong>
                                </p>

                                <img
                                    src="../../images/leaves/withdraw-leave-02-02.png"
                                    alt="Leave withdrawal form and optional withdrawal date"
                                >

                                <div class="step-navigation">

                                    <button class="step-nav-button prev-step">
                                        ← Back
                                    </button>

                                    <button class="step-nav-button next-step">
                                        Next →
                                    </button>

                                </div>

                            </div>

                        </details>


                        <!-- Step 2.3 -->
                        <details class="guide-step withdraw-sub-step">

                            <summary>
                                <span class="step-number">2.3</span>
                                <span>Enter a Reason and Submit</span>
                            </summary>

                            <div class="step-details">

                                <p>
                                    Enter a suitable reason for
                                    withdrawing your leave.
                                </p>

                                <p>
                                    <strong>
                                        Note: Providing a reason
                                        is optional.
                                    </strong>
                                </p>

                                <p>
                                    Click the
                                    <strong>Submit Request</strong>
                                    button to submit your
                                    withdrawal request.
                                </p>

                                <img
                                    src="../../images/leaves/withdraw-leave-02-03.png"
                                    alt="Enter an optional reason and submit the withdrawal request"
                                >

                                <div class="step-navigation">

                                    <button class="step-nav-button prev-step">
                                        ← Back
                                    </button>

                                    <button class="step-nav-button next-step">
                                        Next →
                                    </button>

                                </div>

                            </div>

                        </details>


                        <!-- Step 2.4 -->
                        <details class="guide-step withdraw-sub-step">

                            <summary>
                                <span class="step-number">2.4</span>
                                <span>View the Withdrawal Request</span>
                            </summary>

                            <div class="step-details">

                                <p>
                                    Once successfully submitted,
                                    your leave request will be
                                    updated in the Leave Requests
                                    section.
                                </p>

                                <p>
                                    Your withdrawal request will
                                    remain pending until the required
                                    withdrawal approval process
                                    is completed.
                                </p>

                                <img
                                    src="../../images/leaves/withdraw-leave-02-04.png"
                                    alt="Successfully submitted leave withdrawal request awaiting approval"
                                >

                                <div class="step-navigation">

                                    <button class="step-nav-button prev-step">
                                        ← Back
                                    </button>

                                </div>

                            </div>

                        </details>

                    </div>

                </div>

            </details>

        </section>
    `;

    leavesContent.scrollTop = 0;

}


/* ==============================
   Guide Navigation
============================== */

leavesContent.addEventListener("click", function(event) {

    // Main Guide Navigation
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "apply-leave") {

            showApplyLeaveGuide();

        } else if (guideButton.dataset.guide === "withdraw-leave") {

            showWithdrawLeaveGuide();

        } else if (guideButton.dataset.guide === "back-to-leaves") {

            showLeaves();

        }

        return;

    }


    // Back and Next Buttons
    const stepButton = event.target.closest(
        ".next-step, .prev-step"
    );

    if (!stepButton) return;

    event.preventDefault();
    event.stopPropagation();


    // Identify the current step
    const currentStep = stepButton.closest(".guide-step");

    if (!currentStep) return;


    // Find steps within the same parent section
    const allSteps = Array.from(
        currentStep.parentElement.children
    ).filter(function(step) {

        return step.classList.contains("guide-step");

    });


    const currentIndex = allSteps.indexOf(currentStep);

    let targetStep;


    // Next Step
    if (stepButton.classList.contains("next-step")) {

        targetStep = allSteps[currentIndex + 1];

    }


    // Previous Step
    if (stepButton.classList.contains("prev-step")) {

        targetStep = allSteps[currentIndex - 1];

    }


    // Open the selected step
    if (targetStep) {

        currentStep.removeAttribute("open");

        targetStep.setAttribute("open", "");

        targetStep.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
});

