/* ==============================
   My Reimbursements Elements
============================== */

const reimbursementsContent = document.querySelector(
    ".self-portal-content"
);

const reimbursementsMainContent =
    reimbursementsContent.innerHTML;


/* ==============================
   Show Reimbursements Main Page
============================== */

function showReimbursements() {

    reimbursementsContent.innerHTML =
        reimbursementsMainContent;

    reimbursementsContent.scrollTop = 0;

}


/* ==============================
   How to Apply for Reimbursement
============================== */

function showApplyReimbursementGuide() {

    reimbursementsContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Apply for Reimbursement</h2>

                <p>
                    Follow these steps to submit a
                    reimbursement request through the
                    VAura Self Portal.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-reimbursements"
            >
                ← Back to Reimbersment
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Click Apply</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the <strong>Apply</strong>
                        button in the top-right corner of
                        the My Reimbursements page to open
                        the application form.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-01.png"
                        alt="Click the Apply reimbursement button"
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
                    <span>View the Reimbursement Application Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Apply, the system
                        displays the reimbursement
                        application form.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-02.png"
                        alt="Reimbursement application form"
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
                    <span>Select the Reimbursement Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the appropriate
                        <strong>Reimbursement Type</strong>
                        according to your requirements.
                    </p>

                    <p>
                        After selecting a reimbursement type,
                        the system displays the remaining
                        amount available to claim for that type.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-03.png"
                        alt="Select reimbursement type and view remaining claim amount"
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
                    <span>Enter Claim Amount and Select Claim Month</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the amount you wish to claim
                        in the <strong>Claim Amount</strong>
                        field.
                    </p>

                    <p>
                        Then select the relevant
                        <strong>Claim Month</strong>
                        for your reimbursement request.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-04.png"
                        alt="Enter claim amount and select claim month"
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
                    <span>Add Supporting Documents and Notes</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can upload a supporting document
                        related to your reimbursement request.
                    </p>

                    <p>
                        You can also enter a short note
                        describing the reimbursement.
                    </p>

                    <p>
                        <strong>
                            Note: Both the supporting document
                            and the note are optional.
                        </strong>
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-05.png"
                        alt="Add optional supporting document and reimbursement note"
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
                    <span>Submit the Reimbursement Claim</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the <strong>Submit Claim</strong>
                        button to submit your reimbursement
                        request.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-06.png"
                        alt="Click Submit Claim to submit the reimbursement request"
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


            <!-- Step 7 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">7</span>
                    <span>View the Submitted Reimbursement Request</span>
                </summary>

                <div class="step-details">

                    <p>
                        Once successfully submitted, your
                        reimbursement request will appear
                        in the <strong>My Requests</strong>
                        section.
                    </p>

                    <p>
                        You can view the details of your
                        submitted request and track its
                        approval status.
                    </p>

                    <p>
                        You can also withdraw your request
                        using the available withdrawal option.
                    </p>

                    <p>
                        Once the request is approved or rejected,
                        the system updates its status accordingly.
                    </p>

                    <img
                        src="../../images/reimbursements/apply-reimbursement-07.png"
                        alt="Submitted reimbursement request and approval status"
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

    reimbursementsContent.scrollTop = 0;

}


/* ==============================
   Guide Navigation
============================== */

reimbursementsContent.addEventListener("click", function(event) {

    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "apply-reimbursement") {

            showApplyReimbursementGuide();

        } else if (
            guideButton.dataset.guide === "back-to-reimbursements"
        ) {

            showReimbursements();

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