
/* ==============================
   Payroll About and Overview
============================== */

function showMobilePayroll() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Payroll Module</h3>

            <p>
                The Payroll module allows employees to view
                their monthly payslips, earnings, deductions,
                take-home pay and payroll history.
                Employees can also view detailed salary
                information and download their payslips.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Payroll Overview</h3>

            <p>
                Employees can access the Payroll page
                by tapping Payroll in the bottom
                navigation bar.
            </p>


            <h4>1. Latest Payslip</h4>

            <p>
                Displays the employee's latest available
                payslip, including the payroll month,
                year and current payroll status.
            </p>

            <p>
                <strong>Take-home pay:</strong>
                Displays the final salary amount
                after deductions.
            </p>

            <p>
                <strong>Gross:</strong>
                Displays the total salary amount
                before deductions.
            </p>

            <p>
                <strong>Deductions:</strong>
                Displays the total amount deducted
                from the employee's gross salary.
            </p>


            <h4>2. View Payslip and Download</h4>

            <p>
                <strong>View payslip:</strong>
                Allows employees to view detailed
                information about their payslip.
            </p>

            <p>
                <strong>Download:</strong>
                Provides an option to download
                the payslip.
            </p>


            <h4>3. Year-to-Date Payroll Summary</h4>

            <p>
                Displays a summary of the employee's
                available payroll records for the
                current year.
            </p>

            <p>
                The number of available payslips
                is also displayed.
            </p>

            <p>
                <strong>Take-home:</strong>
                Displays the total take-home pay.
            </p>

            <p>
                <strong>Gross:</strong>
                Displays the total gross salary.
            </p>

            <p>
                <strong>Tax:</strong>
                Displays the total recorded tax amount.
            </p>


            <h4>4. Payroll Chart</h4>

            <p>
                Displays payroll information in a
                chart format, providing employees
                with a visual overview of their
                payroll records.
            </p>


            <h4>5. Payslip History</h4>

            <p>
                Displays available monthly payslips
                grouped by year.
            </p>

            <p>
                Each record displays the payroll month,
                gross salary, take-home pay, currency
                and payroll status.
            </p>

            <p>
                Employees can tap an individual
                payslip to view its details.
            </p>

            <p>
                <strong>Note:</strong>
                Payslips appear once payroll is
                finalized for the month.
            </p>


            <h4>6. Payslip Details</h4>

            <p>
                When employees open a payslip,
                its detailed information appears
                in a panel at the bottom of the screen.
            </p>

            <p>
                A colored indicator displays the
                percentage of salary retained as
                take-home pay and the percentage
                deducted.
            </p>

            <p>
                <strong>Earnings:</strong>
                Displays individual earning components
                and the total gross pay.
            </p>

            <p>
                <strong>Deductions:</strong>
                Displays individual deduction components
                and the total deducted amount.
            </p>

            <p>
                <strong>Gross:</strong>
                Displays the total gross salary.
            </p>

            <p>
                <strong>Cost to Company:</strong>
                Displays the recorded employment cost
                to the company.
            </p>

            <p>
                <strong>Paid On:</strong>
                Displays the payment date or indicates
                that the payment has not yet been made.
            </p>

            <p>
                <strong>Currency:</strong>
                Displays the currency used for
                the payroll record.
            </p>

            <h4>Supporting Screenshots</h4>

            <p>Refer to the following screenshots for a visual overview of the Payroll section in the VAura Self Portal mobile view.</p>

            <div class="mobile-overview-images">
                <img src="images/payroll/payroll-overview-01.png" alt="Payroll overview screenshot 1">
                <img src="images/payroll/payroll-overview-02.png" alt="Payroll overview screenshot 2">
                <img src="images/payroll/payroll-overview-03.png" alt="Payroll overview screenshot 3">
            </div>

        </section>

    `);

}


/* ==============================
   How to Download Payslip
============================== */

function showMobileDownloadPayslipGuide() {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Download Payslip</h2>

                <p>
                    Follow these steps to download,
                    save or share your payslip in VAura.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('payroll')">

                    ← Back to Payroll

                </button>

            </div>

        </div>


        <div class="guide-content mobile-payslip-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Download or View Your Payslip
                </summary>

                <div class="step-details">

                    <p>
                        Tap the <strong>Download</strong>
                        button to download your payslip.
                    </p>

                    <p>
                        If you want to view your payslip
                        before downloading, tap
                        <strong>View Slip</strong>.
                    </p>

                    <img src="images/payroll/download-payslip-1.png"
                         alt="Download or view payslip">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Choose a Download Option
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Download</strong> button,
                        a short pop-up form will appear.
                    </p>

                    <p>
                        You can download your payslip
                        as a PDF or save and share it
                        using an available sharing app.
                    </p>

                    <p>
                        Save a copy to your files
                        or a sharing app for future reference.
                    </p>

                    <img src="images/payroll/download-payslip-2.png"
                         alt="Payslip download options">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(1)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(3)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Open the Payslip Preview
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the download button,
                        the payslip preview will appear.
                    </p>

                    <p>
                        Tap the <strong>Share</strong>
                        icon at the bottom of the preview
                        to save or share your payslip.
                    </p>

                    <img src="images/payroll/download-payslip-3.png"
                         alt="Payslip preview and share icon">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(2)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(4)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Save Your Payslip to Files
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the Share icon,
                        select <strong>Save to Files</strong>
                        from the available options.
                    </p>

                    <p>
                        Choose your preferred folder
                        and save the payslip.
                    </p>

                    <p>
                        You can find your saved payslip
                        in your Files app whenever you need it.
                    </p>

                    <img src="images/payroll/download-payslip-4.png"
                         alt="Save payslip to Files">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobilePayslipStep(3)">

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
        "How to Download Payslip | VAura Self Portal Mobile Guide";

    highlightMobileModule("payroll");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Payslip Step Navigation
============================== */

function goToMobilePayslipStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-payslip-guide .guide-step"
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
