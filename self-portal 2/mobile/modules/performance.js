
/* ==============================
   Performance About and Overview
============================== */

function showMobilePerformance() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Performance Module</h3>

            <p>
                The Performance module allows employees to view
                their performance cycles, assigned goals,
                complete self-evaluations and view performance
                results.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Performance Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>Performance</strong>.
            </p>


            <h4>1. My Cycles</h4>

            <p>
                Displays available performance cycles
                and their current status.
            </p>

            <p>
                Swipe horizontally to view and select
                different cycles.
            </p>

            <p>
                <strong>Expand / Collapse:</strong>
                Switch between the detailed and compact
                cycle views.
            </p>

            <p>
                <strong>Refresh:</strong>
                Reload performance information.
            </p>


            <h4>2. Find a Cycle</h4>

            <p>
                Tap the filter icon or the
                <strong>Change</strong> button to find
                and select a performance cycle.
            </p>

            <p>
                Search by cycle name, select a year
                or use the following filters:
            </p>

            <p><strong>All</strong></p>

            <p><strong>Active</strong></p>

            <p><strong>Reviewing</strong></p>

            <p><strong>Completed</strong></p>


            <h4>3. Selected Cycle</h4>

            <p>
                Displays the selected cycle name,
                date range and current stage.
            </p>

            <p>
                <strong>Goals:</strong>
                Shows whether the goals stage is open or closed.
            </p>

            <p>
                <strong>Review:</strong>
                Displays the review status and deadline.
            </p>

            <p>
                <strong>Results:</strong>
                Indicates the availability of performance results.
            </p>


            <h4>4. Goals</h4>

            <p>
                Displays assigned goals, categories,
                date ranges, weights and submission progress.
            </p>

            <p>
                Employees can search and filter their goals
                and expand individual goals to view more details.
            </p>

            <p>
                Goals become read-only during the review stage.
            </p>

            <p>
                Tap <strong>Evaluate</strong> when
                evaluation is available.
            </p>


            <h4>5. Self Evaluation</h4>

            <p>
                Allows employees to evaluate their
                own performance for the selected cycle.
            </p>

            <p>
                The self-evaluation summary displays:
            </p>

            <p>
                <strong>Weight:</strong>
                Contribution to the final result.
            </p>

            <p>
                <strong>Window:</strong>
                Available evaluation period.
            </p>

            <p>
                <strong>Items to Score:</strong>
                Number of items to evaluate.
            </p>

            <p>
                <strong>Progress:</strong>
                Evaluation completion progress.
            </p>

            <p>
                <strong>Last Saved:</strong>
                Last saved evaluation information.
            </p>

            <p>
                Tap <strong>Start evaluation</strong>
                when the evaluation is open.
            </p>


            <h4>6. Results</h4>

            <p>
                Displays the performance result
                and review submission progress.
            </p>

            <p>
                Employees can identify who still needs
                to submit their evaluations before
                the result is calculated.
            </p>

            <p>
                <strong>Note:</strong>
                Scores remain hidden until the
                performance cycle is completed.
            </p>


            <h4>7. Switch Between Sections</h4>

            <p>
                Tap the dropdown arrow next to
                <strong>My Performance</strong>
                to switch between My Performance
                and Evaluations.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Performance module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/performance/performance-overview-1.png"
                    alt="Performance overview screenshot 1">

                <img src="images/performance/performance-overview-2.png"
                    alt="Performance overview screenshot 2">

                <img src="images/performance/performance-overview-3.png"
                    alt="Performance overview screenshot 3">

                <img src="images/performance/performance-overview-4.png"
                    alt="Performance overview screenshot 4">

                <img src="images/performance/performance-overview-5.png"
                    alt="Performance overview screenshot 5">

                <img src="images/performance/performance-overview-6.png"
                    alt="Performance overview screenshot 6">

            </div>

        </section>

        <!-- <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>
                <li>
                    <button class="guide-link"
                            type="button"
                            onclick="showMobileSelfEvaluationGuide()">

                        How to Complete a Self-Evaluation

                    </button>
                </li>
            </ul>

        </section> -->

    `);

}


/* ==============================
   How to Complete a Self-Evaluation
============================== */

function showMobileSelfEvaluationGuide(fromEvaluations = false) {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Complete a Self-Evaluation</h2>

                <p>
                    Follow these steps to complete and
                    submit your self-evaluation in VAura.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                    ${fromEvaluations ? `

                        <button class="back-button"
                                type="button"
                                onclick="showMobileModule('evaluations')">

                            ← Back to Evaluations

                        </button>

                    ` : ""}


                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('performance')">

                        ← Back to Performance

                    </button>

            </div>

        </div>


        <div class="guide-content mobile-self-evaluation-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the Evaluation Form
                </summary>

                <div class="step-details">

                    <p>
                        Tap any available <strong>Evaluate</strong>
                        button in the Goals section.
                        All Evaluate buttons open the same
                        self-evaluation form.
                    </p>

                    <img src="images/performance/self-evaluation-1.png"
                         alt="Open the self-evaluation form">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Enter Scores and Recommendations
                </summary>

                <div class="step-details">

                    <p>
                        Once the evaluation form opens,
                        enter your scores and recommendation
                        notes for each item.
                    </p>

                    <img src="images/performance/self-evaluation-2.png"
                         alt="Enter evaluation scores and recommendation notes">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Upload Documents and Overall Recommendation
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down to upload your review
                        documents and enter an overall
                        recommendation note for your goals.
                    </p>

                    <img src="images/performance/self-evaluation-3.png"
                         alt="Upload review documents and overall recommendation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Save or Submit the Evaluation
                </summary>

                <div class="step-details">

                    <p>
                        Scroll to the bottom of the form.
                        You can save your progress at any
                        time while scoring.
                    </p>

                    <p>
                        Once completed, tap
                        <strong>Submit evaluation</strong>.
                    </p>

                    <p class="notification-note">
                        <strong>Note:</strong>
                        Submitting locks the evaluation form.
                        However, you can still edit your
                        evaluation while the cycle remains
                        in the review stage.
                    </p>

                    <img src="images/performance/self-evaluation-4.png"
                         alt="Save progress or submit evaluation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    View or Edit the Submitted Evaluation
                </summary>

                <div class="step-details">

                    <p>
                        After submission, you can view
                        your evaluation information.
                        You can also edit the evaluation
                        while the review stage remains open.
                    </p>

                    <img src="images/performance/self-evaluation-5.png"
                         alt="View or edit the submitted evaluation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileSelfEvaluationStep(4)">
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
        "How to Complete a Self-Evaluation | VAura Self Portal Mobile Guide";

    highlightMobileModule("performance");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}

/* ==============================
   Self-Evaluation Step Navigation
============================== */

function goToMobileSelfEvaluationStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-self-evaluation-guide .guide-step"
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
   How to Review and Submit a Goal
============================== */

function showMobileReviewSubmitGoalGuide(fromEvaluations = false) {

    mobileContent.innerHTML = `

        <div class="guide-header">

                <div>

                    <h2>How to Review and Submit a Goal</h2>

                    <p>
                        Follow these steps to review your goals
                        and submit your evaluation in VAura.
                    </p>

                </div>

                <div class="mobile-guide-header-actions">

                    ${fromEvaluations ? `

                        <button class="back-button"
                                type="button"
                                onclick="showMobileModule('evaluations')">

                            ← Back to Evaluations

                        </button>

                    ` : ""}

                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('performance')">

                        ← Back to Performance

                    </button>

                </div>

         </div>


        <div class="guide-content mobile-review-submit-goal-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open Review and Submit
                </summary>

                <div class="step-details">

                    <p>
                        In the self-evaluation form, tap
                        the <strong>Edit Evaluation</strong>
                        button.
                    </p>

                    <p>
                        Then tap
                        <strong>Review and Submit</strong>
                        to continue.
                    </p>

                    <img src="images/performance/review-submit-goal-1.png"
                         alt="Open the Review and Submit button">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Review Your Goals
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the button, the
                        review form will appear.
                    </p>

                    <p>
                        This form displays your goal
                        information. Use
                        <strong>Search Goal</strong>
                        to find an individual goal.
                    </p>

                    <p>
                        Review the information for
                        each of your goals.
                    </p>

                    <img src="images/performance/review-submit-goal-2.png"
                         alt="Review goals and search for individual goals">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(1)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(3)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Save or Submit Your Evaluation
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down to the bottom of
                        the review form.
                    </p>

                    <p>
                        You can save your progress
                        or tap <strong>Submit Evaluation</strong>
                        to submit your evaluation.
                    </p>

                    <img src="images/performance/review-submit-goal-3.png"
                         alt="Save progress or submit evaluation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(2)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(4)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Confirm Successful Submission
                </summary>

                <div class="step-details">

                    <p>
                        After submitting, a confirmation
                        message will appear to indicate
                        that your evaluation was
                        successfully submitted.
                    </p>

                    <p class="notification-note">
                        <strong>Important:</strong>
                        Make sure to submit your evaluation
                        before the performance cycle ends.
                    </p>

                    <img src="images/performance/review-submit-goal-4.png"
                         alt="Successfully submitted evaluation confirmation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileReviewSubmitGoalStep(3)">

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
        "How to Review and Submit a Goal | VAura Self Portal Mobile Guide";

    highlightMobileModule("performance");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Review and Submit Goal Step Navigation
============================== */

function goToMobileReviewSubmitGoalStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-review-submit-goal-guide .guide-step"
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
   How to Edit an Evaluation
============================== */

function showMobileEditEvaluationGuide() {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Edit an Evaluation</h2>

                <p>
                    Follow these steps to edit your evaluation
                    and update your goal information in VAura.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('performance')">

                    ← Back to Performance

                </button>

            </div>

        </div>


        <div class="guide-content mobile-edit-evaluation-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open Edit Evaluation
                </summary>

                <div class="step-details">

                    <p>
                        Tap the <strong>Edit Evaluation</strong>
                        button to open your evaluation for editing.
                    </p>

                    <img src="images/performance/edit-evaluation-1.png"
                         alt="Edit evaluation button">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(2)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Edit Your Goals
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the button, your
                        goals form will appear.
                    </p>

                    <p>
                        Use <strong>Search Goal</strong>
                        to find individual goals and
                        make the required changes.
                    </p>

                    <img src="images/performance/edit-evaluation-2.png"
                         alt="Search and edit goals in the evaluation form">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(1)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(3)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Save or Submit Your Changes
                </summary>

                <div class="step-details">

                    <p>
                        After making your changes,
                        scroll down to the bottom
                        of the form.
                    </p>

                    <p>
                        Tap <strong>Submit Evaluation</strong>
                        to submit your updated evaluation.
                    </p>

                    <p>
                        You can also save your progress
                        before submitting.
                    </p>

                    <img src="images/performance/edit-evaluation-3.png"
                         alt="Save progress or submit updated evaluation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(2)">

                            ← Back

                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(4)">

                            Next →

                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    View Your Updated Evaluation
                </summary>

                <div class="step-details">

                    <p>
                        After submitting your changes,
                        you can view your evaluation
                        with the updated information.
                    </p>

                    <img src="images/performance/edit-evaluation-4.png"
                         alt="Successfully updated evaluation">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileEditEvaluationStep(3)">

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
        "How to Edit an Evaluation | VAura Self Portal Mobile Guide";

    highlightMobileModule("performance");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Edit Evaluation Step Navigation
============================== */

function goToMobileEditEvaluationStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-edit-evaluation-guide .guide-step"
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
