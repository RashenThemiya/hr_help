/* ==============================
   Performance Elements
============================== */

const performanceContent = document.querySelector(
    ".self-portal-content"
);


/* ==============================
   My Performance Overview
============================== */

function showMyPerformanceOverview() {

    performanceContent.innerHTML = `
        <h2>My Performance</h2>


        <!-- About My Performance -->
        <section class="module-intro">

            <h3>About My Performance</h3>

            <p>
                The My Performance section allows employees
                to view their assigned performance cycles,
                criteria, goals, self-evaluations, and
                performance results.
            </p>

        </section>


        <!-- My Performance Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The My Performance Cycles section displays
                the performance cycles assigned to the employee.
            </p>

            <p>
                Each <strong>Performance Cycle Card</strong>
                displays the cycle name, year, duration,
                current status, and performance score
                when available.
            </p>

            <p>
                Employees can use the search bar, cycle
                status filter, and year selection to locate
                specific performance cycles.
            </p>

            <p>
                Click the <strong>Collapse</strong> button
                to collapse the performance cycle cards.
            </p>

             <!-- Overview Screenshot -->
            <img
                src="../../images/performance/my-performance-overview-01.png"
                alt="My Performance Cycles, filters, criteria, goals, self-evaluation and results tabs"
            >


            <!-- Available Tabs -->
           <!-- <h4>Available Tabs</h4> -->

           <!-- <p>
                <strong>Criteria &amp; Goals:</strong>
                View assigned performance criteria, goals,
                goal duration, weight, and submission status.
                
            </p>-->

            <!--<p>
                <strong>Self Evaluation:</strong>
                Access the self-evaluation section of
                your performance cycles.
            </p>-->

           <!-- <p>
                <strong>Results:</strong>
                View your performance evaluation results
                when they become available.
            </p>-->

            <!-- Explore Available Tabs -->
            <h4>Explore Available Tabs</h4>

            <p>
                Select a tab below to learn about its functionality.
            </p>


            <!-- Performance Tabs -->
            <div class="performance-tabs">

                <button
                    type="button"
                    class="performance-tab active"
                    data-performance-tab="criteria"
                    aria-pressed="true"
                >
                    Criteria &amp; Goals
                </button>

                <button
                    type="button"
                    class="performance-tab"
                    data-performance-tab="self-evaluation"
                    aria-pressed="false"
                >
                    Self Evaluation
                </button>

                <button
                    type="button"
                    class="performance-tab"
                    data-performance-tab="results"
                    aria-pressed="false"
                >
                    Results
                </button>

            </div>


            <!-- Criteria and Goals -->
            <div
                class="performance-tab-content"
                id="performance-tab-criteria"
            >

                <h4>Criteria &amp; Goals</h4>

                <p>
                    The Criteria &amp; Goals tab displays the
                    performance criteria and goals assigned to
                    you across your performance cycles.
                </p>

                <p>
                    You can view goal details, duration,
                    weight, and submission status.
                </p>

                <p>
                    Use the <strong>Search Goals</strong> search bar
                    to locate specific goals.
                </p>

                <p>
                    Switch between <strong>All</strong> and
                    <strong>Not started</strong> to filter
                    your goals according to their status.
                </p>

                <img
                    src="../../images/performance/performance-criteria-goals.png"
                    alt="Criteria and Goals overview"
                >

            </div>


            <!-- Self Evaluation -->
            <div
                class="performance-tab-content"
                id="performance-tab-self-evaluation"
                hidden
            >

                <h4>Self Evaluation</h4>

                <p>
                    The Self Evaluation tab displays your own
                    goals assigned through performance cycles.
                </p>

                <p>
                    Employees can evaluate their assigned goals
                    and review their evaluation information
                    after completing the evaluation.
                </p>

                <p>
                    Use the search bar and available filters
                    to locate specific goals for self-evaluation.
                </p>

                <img
                    src="../../images/performance/performance-self-evaluation.png"
                    alt="Self Evaluation overview"
                >
            </div>


            <!-- Results -->
            <div
                class="performance-tab-content"
                id="performance-tab-results"
                hidden
            >

                <h4>Results</h4>

                <p>
                    The Results tab displays the final performance
                    scores achieved by the employee in each
                    completed performance cycle.
                </p>

                <p>
                    Employees can review their final performance
                    results when they become available.
                </p>

                <img
                    src="../../images/performance/performance-results.png"
                    alt="Performance Results overview"
                >

            </div>

            <!-- What Can You Do Here -->
            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="start-goal"
                        >
                            How to Start a Goal
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="self-evaluation"
                        >
                            How to Complete a Self-Evaluation
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="view-performance-results"
                        >
                            How to View Performance Results
                        </button>
                    </li>

                </ul>

            </section>

        </section>
    `;

    performanceContent.scrollTop = 0;

}

/* ==============================
   How to Start a Goal
============================== */

function showStartGoalGuide() {

    performanceContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Start a Goal</h2>

                <p>
                    Follow these steps to start a goal,
                    add supporting information, and
                    submit it for review.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-my-performance"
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
                    <span>Select a Performance Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the My Performance section,
                        select the relevant
                        <strong>Performance Cycle</strong>
                        to access its details.
                    </p>

                    <img
                        src="../../images/performance/start-goal-01.png"
                        alt="Select a performance cycle"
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
                    <span>View Goal Details and Click Start</span>
                </summary>

                <div class="step-details">

                    <p>
                        After selecting a performance cycle,
                        you can view its details and
                        assigned goals.
                    </p>

                    <p>
                        Click the <strong>Start</strong>
                        button to start the relevant goal.
                    </p>

                    <img
                        src="../../images/performance/start-goal-02.png"
                        alt="View goal details and click Start"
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
                    <span>Add an Opening Note and Start the Goal</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable description in the
                        <strong>Opening Note</strong> field.
                    </p>

                    <p>
                        <strong>
                            Note: The opening note is optional.
                        </strong>
                    </p>

                    <p>
                        Click the <strong>Start Goal</strong>
                        button to start your goal.
                    </p>

                    <img
                        src="../../images/performance/start-goal-03.png"
                        alt="Enter an optional opening note and start the goal"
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
                    <span>Add Documents and Submit for Review</span>
                </summary>

                <div class="step-details">

                    <p>
                        After starting the goal, the opening
                        note, if provided, will appear as
                        a comment.
                    </p>

                    <p>
                        You can also upload documents related
                        to your goal using the following
                        two document types:
                    </p>

                    <p>
                        <strong>Completion Evidence:</strong>
                        Documents that provide evidence
                        of goal completion.
                    </p>

                    <p>
                        <strong>Supporting Material:</strong>
                        Additional documents that support
                        your goal-related work.
                    </p>

                    <p>
                        After adding the relevant information,
                        click the <strong>Save</strong> button.
                    </p>

                    <p>
                        Once saved, you can submit the
                        goal for review by clicking
                        <strong>Submit Review</strong>.
                    </p>

                    <img
                        src="../../images/performance/start-goal-04.png"
                        alt="Add comments and documents, save and submit the goal for review"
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
                    <span>Confirm the Submitted Goal</span>
                </summary>

                <div class="step-details">

                    <p>
                        After successfully submitting the
                        goal for review, you can see that
                        its current status has changed to
                        <strong>Submitted</strong>.
                    </p>

                    <img
                        src="../../images/performance/start-goal-05.png"
                        alt="Goal status updated to Submitted"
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

    performanceContent.scrollTop = 0;

}

/* ==============================
   How to Complete a Self-Evaluation
============================== */

function showSelfEvaluationGuide() {

    performanceContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Complete a Self-Evaluation</h2>

                <p>
                    Follow these steps to evaluate your
                    performance goals and submit your
                    self-evaluation.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-my-performance"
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
                    <span>Select and Start a Self-Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the My Performance section,
                        select the <strong>Self Evaluation</strong>
                        tab.
                    </p>

                    <p>
                        Here, you can view your available
                        self-evaluations and their review
                        closing dates.
                    </p>

                    <p>
                        If the evaluation period is still open,
                        click the <strong>Evaluate</strong>
                        button to start your self-evaluation.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-01.png"
                        alt="Select the Self Evaluation tab and start an evaluation"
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
                    <span>Evaluate Your Performance Goals</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Evaluate, the system
                        displays the self-evaluation form
                        with your evaluation information
                        and assigned goals.
                    </p>

                    <p>
                        Use the search bar to locate
                        specific goals.
                    </p>

                    <p>
                        Enter a suitable <strong>Score</strong>
                        for each goal and add a recommendation
                        note where applicable.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-02.png"
                        alt="Self-evaluation form with goal scores and recommendation notes"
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
                    <span>Upload Review Documents and Add Recommendations</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down the self-evaluation form
                        to find the review documents and
                        overall recommendation section.
                    </p>

                    <p>
                        You can upload relevant
                        <strong>Review Documents</strong>
                        to support your self-evaluation.
                    </p>

                    <p>
                        You can also enter an
                        <strong>Overall Recommendation</strong>
                        message regarding your performance.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-03.png"
                        alt="Upload review documents and enter an overall recommendation"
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
                    <span>Save or Submit Your Self-Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the self-evaluation
                        form, click the <strong>Submit</strong>
                        button to submit your evaluation.
                    </p>

                    <p>
                        You can also use the
                        <strong>Save</strong> button at any
                        time while scoring to save your progress
                        and continue later.
                    </p>

                    <p>
                        <strong>Note:</strong>
                        Submitting locks the evaluation form.
                        However, you can still edit your
                        submitted evaluation while the
                        performance cycle remains in review.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-04.png"
                        alt="Save evaluation progress or submit the completed self-evaluation"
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
                    <span>View the Submitted Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        After successfully submitting your
                        self-evaluation, the system displays
                        the submitted evaluation details.
                    </p>

                    <p>
                        You can see that the evaluation
                        status has changed to
                        <strong>Submitted</strong>.
                    </p>

                    <p>
                        You can also review your evaluation
                        scores and other evaluation information.
                    </p>

                    <p>
                        Click the <strong>Edit Evaluation</strong>
                        button if you need to make changes
                        while the performance cycle remains
                        in review.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-05.png"
                        alt="Submitted evaluation details, scores and Edit Evaluation button"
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
                    <span>Confirm the Updated Self-Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        After closing the evaluation form,
                        you can view the updated evaluation
                        information in the Self Evaluation tab.
                    </p>

                    <p>
                        The evaluation list displays the
                        updated status and relevant
                        evaluation details.
                    </p>

                    <img
                        src="../../images/performance/self-evaluation-06.png"
                        alt="Updated self-evaluation information in the evaluation list"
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

    performanceContent.scrollTop = 0;

}


/* ==============================
   Evaluations Overview
============================== */

function showEvaluationsOverview() {

    performanceContent.innerHTML = `
        <h2>Evaluations</h2>

        <!-- About Evaluations -->
        <section class="module-intro">

            <h3>About Evaluations</h3>

            <p>
                The Evaluations section allows employees to
                view their self-evaluations and the reviews
                they need to complete in VAura.
            </p>

            <p>
                Here, employees can track evaluation progress,
                start pending evaluations, and review submitted
                evaluation information.
            </p>

        </section>

        <!-- Evaluations Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                At the top of the Evaluations page, you can see
                summary cards that provide a quick overview of
                your evaluation status.
            </p>

            <p>
                These cards show the number of evaluations that are
                <strong>To do</strong>,
                <strong>In progress</strong>,
                <strong>Closing soon</strong>, and
                <strong>Submitted</strong>.
            </p>

            <p>
                Below the summary cards, the evaluation section
                displays the list of reviews that belong to you.
                This area helps you monitor your pending and
                completed evaluations.
            </p>

            <p>
                If a self-evaluation is available, you can click
                the <strong>Start self-evaluation</strong> button
                to begin it.
            </p>

            <p>
                Use the <strong>Search</strong> bar to find a
                specific evaluation by employee name, role,
                or cycle.
            </p>

            <p>
                You can also use the available filter buttons such as
                <strong>All</strong>, <strong>To do</strong>, and
                <strong>Submitted</strong> to view evaluations
                based on their current status.
            </p>

            <p>
                The <strong>Sort</strong> option helps arrange
                evaluations, for example by those closing soonest.
            </p>

            <p>
                The <strong>Group By</strong> option allows you
                to organize evaluations in different ways,
                such as by cycle or due status.
            </p>

            <p>
                In the evaluation list, you can see useful details
                such as the employee name, employee number,
                related cycle, role of the evaluation,
                review closing date, current status,
                and the available action button.
            </p>

            <p>
                If an evaluation is still pending,
                click the <strong>Evaluate</strong> button
                to open and complete it.You can also see finalized evaluations with the status "Submitted" and view their details.
            </p>

            <!-- Evaluation Permissions Note -->
            <div class="notification-note">

                <strong>Note:</strong>

                <p>
                    Employees without team leadership permissions
                    can only view their own self-evaluations.
                    However, employees with relevant team leadership
                    permissions can also view and evaluate their team
                    members for the relevant Performance Cycle.
                </p>

            </div>

            <img
                src="../../images/performance/evaluations-overview-01.png"
                alt="Evaluations overview showing summary cards, filters, evaluation list and action buttons"
            >

            <!-- What Can You Do Here -->
            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="complete-evaluation"
                        >
                            How to Complete an Evaluation
                        </button>
                    </li>

                </ul>

            </section>

        </section>
    `;

    performanceContent.scrollTop = 0;

}

/* ==============================
   How to Complete an Evaluation
============================== */

function showCompleteEvaluationGuide() {

    performanceContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Complete an Evaluation</h2>

                <p>
                    Follow these steps to complete your
                    self-evaluation or evaluate another
                    employee according to your assigned
                    permissions.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-evaluations"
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
                    <span>Select and Start an Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Evaluations section, click
                        the relevant evaluation button
                        to open the evaluation form.
                    </p>

                    <p>
                        <strong>Self-Evaluation:</strong>
                        Allows you to evaluate your own
                        performance goals and criteria.
                    </p>

                    <p>
                        <strong>Employee Evaluation:</strong>
                        Allows you to evaluate other employees
                        according to your assigned evaluation
                        permissions.
                    </p>

                    <p>
                        <strong>Note:</strong>
                        Employee evaluations are available
                        only to employees with the relevant
                        evaluation permissions.
                    </p>

                    <img
                        src="../../images/performance/complete-evaluation-01.png"
                        alt="Select a self-evaluation or employee evaluation"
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
                    <span>Enter Scores and Recommendations</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking the evaluation button,
                        the system displays the evaluation form.
                    </p>

                    <p>
                        Review the available criteria and
                        goals displayed in the form.
                    </p>

                    <p>
                        Enter an appropriate
                        <strong>Score</strong> for each goal
                        and add a relevant recommendation
                        message.
                    </p>

                    <img
                        src="../../images/performance/complete-evaluation-02.png"
                        alt="Evaluation form with goal scores and recommendation messages"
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
                    <span>Add Review Documents and Overall Recommendations</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down the evaluation form
                        to find the review documents and
                        overall recommendation section.
                    </p>

                    <p>
                        You can upload relevant
                        <strong>Review Documents</strong>
                        to support the evaluation.
                    </p>

                    <p>
                        Enter an
                        <strong>Overall Recommendation</strong>
                        message based on the evaluated
                        goals and criteria.
                    </p>

                    <img
                        src="../../images/performance/complete-evaluation-03.png"
                        alt="Upload review documents and enter overall recommendations"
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
                    <span>Save or Submit the Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the evaluation form,
                        you can save your progress or submit
                        the completed evaluation.
                    </p>

                    <p>
                        <strong>Save:</strong>
                        Save your progress at any time
                        while scoring and continue later.
                    </p>

                    <p>
                        <strong>Submit:</strong>
                        Submit the completed evaluation
                        for the relevant performance cycle.
                    </p>

                    <p>
                        <strong>Note:</strong>
                        Submitting locks the evaluation form.
                        However, you can still edit it while
                        the performance cycle remains in review.
                    </p>

                    <img
                        src="../../images/performance/complete-evaluation-04.png"
                        alt="Save evaluation progress or submit the completed evaluation"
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
                    <span>View and Edit the Saved Evaluation</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking the Save button,
                        the system displays the saved
                        evaluation details.
                    </p>

                    <p>
                        Here, you can review the evaluation
                        scores, recommendations, current
                        status, and other relevant information.
                    </p>

                    <p>
                        You can also click the
                        <strong>Edit Evaluation</strong>
                        button to make further changes
                        when editing is available.
                    </p>

                    <img
                        src="../../images/performance/complete-evaluation-05.png"
                        alt="View saved evaluation information and edit the evaluation"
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

    performanceContent.scrollTop = 0;

}

/* ==============================
   How to View Performance Results
============================== */

function showPerformanceResultsGuide() {

    performanceContent.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to View Performance Results</h2>
            </div>

            <button
                class="back-button"
                data-guide="back-to-my-performance"
            >
                ← Back
            </button>

        </div>


        <!-- Performance Results -->
        <section class="employee-overview-section">

            <p>
                Click the <strong>Results</strong> tab
                in the My Performance section to view
                the final results of your criteria
                and goal evaluations.
            </p>

            <img
                src="../../images/performance/performance-results.png"
                alt="View final performance evaluation results"
            >

        </section>
    `;

    performanceContent.scrollTop = 0;

}


/* ==============================
   Default Content
============================== */

showMyPerformanceOverview();

/* ==============================
   Performance Tab Switching
============================== */

function showPerformanceTab(tabName) {

    const performanceTabButtons =
        performanceContent.querySelectorAll(
            ".performance-tab"
        );

    const performanceTabContents =
        performanceContent.querySelectorAll(
            ".performance-tab-content"
        );


    // Highlight the selected tab
    performanceTabButtons.forEach(function(button) {

        const isActive =
            button.dataset.performanceTab === tabName;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });


    // Display the selected tab content
    performanceTabContents.forEach(function(content) {

        content.hidden =
            content.id !== "performance-tab-" + tabName;

    });

}

/* ==============================
   Performance Guide Navigation
============================== */

performanceContent.addEventListener("click", function(event) {

    // Main Guide Buttons
    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        if (guideButton.dataset.guide === "start-goal") {
 
         showStartGoalGuide();

        } else if (
            guideButton.dataset.guide === "self-evaluation"
        ) {

            showSelfEvaluationGuide();

        } else if (
            guideButton.dataset.guide === "view-performance-results"
        ) {

            showPerformanceResultsGuide();

        } else if (
            guideButton.dataset.guide === "complete-evaluation"
        ) {

            showCompleteEvaluationGuide();

        } else if (
            guideButton.dataset.guide === "back-to-my-performance"
        ) {

            showMyPerformanceOverview();

        } else if (
            guideButton.dataset.guide === "back-to-evaluations"
        ) {

            showEvaluationsOverview();

        }

    }


    // Step Back and Next Buttons
    const stepButton = event.target.closest(
        ".next-step, .prev-step"
    );

    if (!stepButton) return;


    const currentStep = stepButton.closest(".guide-step");

    if (!currentStep) return;


    let targetStep;


    // Next Step
    if (stepButton.classList.contains("next-step")) {

        targetStep = currentStep.nextElementSibling;

    }


    // Previous Step
    if (stepButton.classList.contains("prev-step")) {

        targetStep = currentStep.previousElementSibling;

    }


    // Open the Selected Step
    if (targetStep && targetStep.classList.contains("guide-step")) {

        currentStep.removeAttribute("open");

        targetStep.setAttribute("open", "");

        targetStep.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

});


/* ==============================
   Performance Tab Navigation
============================== */

performanceContent.addEventListener("click", function(event) {

    const tabButton = event.target.closest(
        "[data-performance-tab]"
    );

    if (!tabButton) return;

    showPerformanceTab(
        tabButton.dataset.performanceTab
    );

});