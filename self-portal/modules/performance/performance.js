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

        <section class="module-intro">

            <h3>About Evaluations</h3>

            <p>
                Learn about the evaluations available
                to you in VAura.
            </p>

        </section>


        <!-- Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <!-- Overview content will be added here -->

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