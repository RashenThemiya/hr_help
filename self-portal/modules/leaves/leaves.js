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
                ← Back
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

                    <p>
                        You can also withdraw your leave request
                        using the available withdrawal option.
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
   Guide Navigation
============================== */

leavesContent.addEventListener("click", function(event) {

    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "apply-leave") {

            showApplyLeaveGuide();

        } else if (guideButton.dataset.guide === "back-to-leaves") {

            showLeaves();

        }

        return;

    }


    // Next Step
    const nextButton = event.target.closest(".next-step");

    if (nextButton) {

        const currentStep = nextButton.closest(".guide-step");

        const nextStep = currentStep.nextElementSibling;

        if (nextStep && nextStep.classList.contains("guide-step")) {

            currentStep.removeAttribute("open");

            nextStep.setAttribute("open", "");

            nextStep.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        return;

    }


    // Previous Step
    const prevButton = event.target.closest(".prev-step");

    if (prevButton) {

        const currentStep = prevButton.closest(".guide-step");

        const prevStep = currentStep.previousElementSibling;

        if (prevStep && prevStep.classList.contains("guide-step")) {

            currentStep.removeAttribute("open");

            prevStep.setAttribute("open", "");

            prevStep.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }

});