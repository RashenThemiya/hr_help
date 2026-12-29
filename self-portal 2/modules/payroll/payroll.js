
/* ==============================
   My Payroll Elements
============================== */

const payrollContent = document.querySelector(
    ".self-portal-content"
);

const payrollMainContent = payrollContent.innerHTML;


/* ==============================
   Show My Payroll Main Page
============================== */

function showPayrollOverview() {

    payrollContent.innerHTML = payrollMainContent;

    payrollContent.scrollTop = 0;

    highlightPortalSidebarGuide("payroll-overview");

}


/* ==============================
   How to Download Payslip
============================== */

function showDownloadPayslipGuide() {

    payrollContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Download Payslip</h2>

                <p>
                    Follow these steps to view and print
                    your payslip through the VAura Self Portal.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-payroll"
            >
                ← Back to Payroll
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Expand Finalized Payroll</span>
                </summary>

                <div class="step-details">

                    <p>
                        First, expand the
                        <strong>Finalized Payroll</strong>
                        section.
                    </p>

                    <img
                        src="../../images/payroll/download-payslip-01.png"
                        alt="Expand Finalized Payroll"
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
                    <span>Click the Download Button</span>
                </summary>

                <div class="step-details">

                    <p>
                        Now you can see your payroll details.
                        Click the <strong>Download</strong>
                        button in the top-right corner.
                    </p>

                    <img
                        src="../../images/payroll/download-payslip-02.png"
                        alt="Click the Download button"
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
                    <span>View and Print Your Payslip</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Download, your payslip
                        will appear in a form.
                    </p>

                    <p>
                        You can view your payslip and click
                        the <strong>Print</strong> button
                        to print it.
                    </p>

                    <img
                        src="../../images/payroll/download-payslip-03.png"
                        alt="View and print your payslip"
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

    payrollContent.scrollTop = 0;

}


/* ==============================
   Guide Navigation
============================== */

payrollContent.addEventListener("click", function(event) {

    // Back to Payroll
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "back-to-payroll") {

            showPayrollOverview();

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
