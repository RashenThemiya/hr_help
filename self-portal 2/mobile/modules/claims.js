
/* ==============================
   Claims About and Overview
============================== */

function showMobileClaims() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Claims Module</h3>

            <p>
                The Claims module allows employees to submit
                reimbursement requests for eligible work-related
                expenses, view their available reimbursement limits
                and track the approval and payment status of
                submitted claims.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Claims Overview</h3>

            <p>
                Employees can access the My claims page
                by tapping More in the bottom navigation bar
                and selecting Claims.
            </p>


            <h4>1. Claims Summary</h4>

            <p>
                Displays a summary of the employee's
                reimbursement claims and payment information.
            </p>

            <p>
                <strong>Waiting for approval:</strong>
                Displays the total claim amount
                awaiting approval.
            </p>

            <p>
                <strong>To be paid:</strong>
                Displays the approved claim amount
                awaiting payment, along with the
                relevant salary month.
            </p>

            <p>
                <strong>Paid in the Year:</strong>
                Displays the total reimbursement amount
                paid during the displayed year and the
                number of paid claims.
            </p>


            <h4>2. Your Limits</h4>

            <p>
                Displays the reimbursement categories
                available to the employee and their
                remaining reimbursement limits.
            </p>

            <p>
                A progress bar helps employees identify
                how much of their reimbursement limit
                has been used.
            </p>

            <p>
                The system also identifies taxable
                reimbursement categories using
                the <strong>Taxable</strong> label.
            </p>


            <h4>3. Claim Filters</h4>

            <p>
                Employees can filter their reimbursement
                claims according to the current status.
            </p>

            <p>
                <strong>All:</strong>
                Displays all reimbursement claims.
            </p>

            <p>
                <strong>Pending:</strong>
                Displays claims awaiting approval.
            </p>

            <p>
                <strong>Approved:</strong>
                Displays approved claims.
            </p>

            <p>
                <strong>Paid:</strong>
                Displays claims that have been paid.
            </p>

            <p>
                <strong>Rejected:</strong>
                Displays claims that rejected claims.
            </p>

            <p>
                <strong>Withdrawn:</strong>
                Displays claims that withdrawn claims.
            </p>

            <p>
                The number of claims under each
                status is also displayed.
            </p>


            <h4>4. Claim Records</h4>

            <p>
                Reimbursement claims are grouped
                according to the month in which
                the expenses were incurred.
            </p>

            <p>
                Each record displays the claim amount,
                reimbursement category, current status
                and relevant payment information.
            </p>

            <p>
                The total claim amount for each
                displayed month is also shown.
            </p>


            <h4>5. Claim Details</h4>

            <p>
                Employees can tap an individual claim
                to view its detailed information in
                a panel at the bottom of the screen.
            </p>

            <p>
                The claim amount, reimbursement category,
                approval status and applicable tax
                information are displayed.
            </p>

            <p>
                <strong>Spent In:</strong>
                Displays the month in which the
                expense was incurred.
            </p>

            <p>
                <strong>Paid With:</strong>
                Displays the salary month associated
                with the reimbursement payment.
            </p>

            <p>
                <strong>Sent On:</strong>
                Displays the date on which
                the claim was submitted.
            </p>

            <p>
                <strong>Limit Left:</strong>
                Displays the remaining reimbursement
                limit for the relevant category.
            </p>

            <p>
                <strong>Your Note:</strong>
                Displays the description provided
                by the employee when submitting the claim.
            </p>


            <h4>6. Approvals</h4>

            <p>
                The Approvals section displays the
                progress of the reimbursement claim,
                from submission to payment.
            </p>

            <p>
                <strong>You claimed:</strong>
                Displays the claim submission information.
            </p>

            <p>
                <strong>Team Lead:</strong>
                Displays the team lead approval information
                where applicable.
            </p>

            <p>
                <strong>Paid with your salary:</strong>
                Displays the payroll-related payment stage
                of the reimbursement claim.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Claims module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/claims/claims-overview-1.png"
                    alt="Claims overview screenshot 1">

                <img src="images/claims/claims-overview-2.png"
                    alt="Claims overview screenshot 2">

                <img src="images/claims/claims-overview-3.png"
                    alt="Claims overview screenshot 3">

            </div>

        </section>

        <!-- <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>
                <li>
                    <button class="guide-link"
                            type="button"
                            onclick="showMobileApplyClaimGuide()">

                        How to Submit a Claim

                    </button>
                </li>
            </ul>

        </section> -->

    `);

}


/* ==============================
   How to Submit a Claim
============================== */

function showMobileApplyClaimGuide() {

    mobileContent.innerHTML = `
        
        <div class="guide-header">

            <div>
                <h2>How to Submit a Claim</h2>

                <p>
                    Follow these steps to submit
                    a reimbursement claim in VAura.
                </p>
            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('claims')">
                    ← Back to Claims
                </button>

            </div>

        </div>

        <div class="guide-content mobile-claims-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the Claim Request Form
                </summary>

                <div class="step-details">

                    <p>
                        Tap the <strong>+ New claim</strong>
                        button.
                    </p>

                    <img src="images/claims/apply-claim-1.png"
                         alt="New claim button">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Select a Reimbursement Category
                </summary>

                <div class="step-details">

                    <p>
                        Select the reimbursement category
                        that matches your expense.
                    </p>

                    <img src="images/claims/apply-claim-2.png"
                         alt="Select a reimbursement category">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Enter Expense Details
                </summary>

                <div class="step-details">

                    <p>
                        Enter the amount you spent and
                        select when the expense was incurred.
                    </p>

                    <img src="images/claims/apply-claim-3.png"
                         alt="Enter claim amount and expense period">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Attach Receipt and Submit the Claim
                </summary>

                <div class="step-details">

                    <p>
                        Attach a receipt and enter an optional
                        note if needed. Once the form is complete,
                        tap <strong>Send claim</strong>.
                    </p>

                    <img src="images/claims/apply-claim-4.png"
                         alt="Attach receipt and send claim">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    View the Submitted Claim
                </summary>

                <div class="step-details">

                    <p>
                        Your claim is now submitted and
                        waiting for approval.
                    </p>

                    <img src="images/claims/apply-claim-5.png"
                         alt="Submitted claim waiting for approval">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimStep(4)">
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
        "How to Submit a Claim | VAura Self Portal Mobile Guide";

    animateMobileContent();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}

/* ==============================
   Claim Step Navigation
============================== */

function goToMobileClaimStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-claims-guide .guide-step"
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
