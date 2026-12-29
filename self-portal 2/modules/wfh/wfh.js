/* ==============================
   My WFH Elements
============================== */

const wfhContent = document.querySelector(
    ".self-portal-content"
);

const wfhMainContent = wfhContent.innerHTML;


/* ==============================
   Show My WFH Main Page
============================== */

function showWFH() {

    wfhContent.innerHTML = wfhMainContent;

    wfhContent.scrollTop = 0;

}


/* ==============================
   How to Apply for WFH
============================== */

function showApplyWFHGuide() {

    wfhContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Apply for WFH</h2>

                <p>
                    Follow these steps to apply for
                    Work From Home through the VAura
                    Self Portal.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-wfh"
            >
                ← Back to WFH
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Click Apply WFH</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the <strong>Apply WFH</strong> button
                        to open the Work From Home application form.
                    </p>

                    <img
                        src="../../images/wfh/apply-wfh-01.png"
                        alt="Click the Apply WFH button"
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
                    <span>View the WFH Application Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Apply WFH, the system
                        displays the Work From Home application form.
                    </p>

                    <img
                        src="../../images/wfh/apply-wfh-02.png"
                        alt="Work From Home application form"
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
                    <span>Select Start and End Dates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the <strong>Start Date</strong>
                        and <strong>End Date</strong> for your
                        Work From Home request.
                    </p>

                    <p>
                        You can also select the required dates
                        directly from the calendar.
                    </p>

                    <img
                        src="../../images/wfh/apply-wfh-03.png"
                        alt="Select Work From Home start and end dates"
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
                    <span>Enter the Reason and Submit</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable reason for requesting
                        Work From Home.
                    </p>

                    <p>
                        After completing the required fields,
                        click <strong>Submit Request</strong>.
                    </p>

                    <img
                        src="../../images/wfh/apply-wfh-04.png"
                        alt="Enter the reason and submit the WFH request"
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
                    <span>View the Submitted WFH Request</span>
                </summary>

                <div class="step-details">

                    <p>
                        Once successfully submitted, your WFH
                        request will appear in the requests list.
                    </p>

                    <p>
                        The request status will remain
                        <strong>Pending</strong> until the required
                        approval process is completed.
                    </p>

                    <p>
                        Once approved, you can view the updated
                        approval status in the same list.
                    </p>

                    <p>
                        You can also withdraw your WFH request
                        by clicking the <strong>Withdraw</strong>
                        button when available.
                    </p>

                    <img
                        src="../../images/wfh/apply-wfh-05.png"
                        alt="Successfully submitted WFH request and approval status"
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

    wfhContent.scrollTop = 0;

}


/* ==============================
   Guide Navigation
============================== */

wfhContent.addEventListener("click", function(event) {

    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "apply-wfh") {

            showApplyWFHGuide();

        } else if (guideButton.dataset.guide === "back-to-wfh") {

            showWFH();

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