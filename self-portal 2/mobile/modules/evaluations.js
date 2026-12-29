
/* ==============================
   Evaluations About and Overview
============================== */

function showMobileEvaluations() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the Evaluations Module</h3>

            <p>
                The Evaluations module allows employees to
                complete self-evaluations, view assigned
                evaluations and track their submission progress.
                Lead Employees can also evaluate assigned
                team members.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>Evaluations Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>Evaluations</strong>.
            </p>


            <h4>1. Evaluation Summary</h4>

            <p>
                Displays a quick summary of assigned evaluations.
            </p>

            <p>
                <strong>To do:</strong>
                Evaluations not started yet.
            </p>

            <p>
                <strong>In progress:</strong>
                Evaluations saved as drafts.
            </p>

            <p>
                <strong>Closing soon:</strong>
                Evaluations closing within three days.
            </p>

            <p>
                <strong>Submitted:</strong>
                Number of submitted evaluations out of
                the total assigned reviews.
            </p>


            <h4>2. Review Progress</h4>

            <p>
                Displays the overall submission progress,
                remaining evaluations and the nearest
                evaluation deadline.
            </p>

            <p>
                Tap <strong>Start self-evaluation</strong>
                to begin your self-evaluation.
            </p>


            <h4>3. Evaluation Types</h4>

            <p>
                <strong>All:</strong>
                Displays all assigned evaluations.
            </p>

            <p>
                <strong>Self:</strong>
                Displays your own self-evaluations.
            </p>

            <p>
                <strong>Approval level:</strong>
                Displays evaluations assigned to you
                for other employees.
            </p>

            <p class="notification-note">
                <strong>Note:</strong>
                The Approval level section is only
                available to Lead Employees.
            </p>


            <h4>4. Search and Filters</h4>

            <p>
                Search evaluations by employee name,
                role or cycle.
            </p>

            <p>
                Use the filter icon to access
                additional filtering options.
            </p>


            <h4>5. Evaluation Status Filters</h4>

            <p>
                <strong>All:</strong>
                Displays all evaluations in the selected category.
            </p>

            <p>
                <strong>To do:</strong>
                Displays evaluations that still need
                to be completed.
            </p>

            <p>
                <strong>Submitted:</strong>
                Displays submitted evaluations.
            </p>


            <h4>6. Evaluation Records</h4>

            <p>
                Each evaluation record displays the
                employee's name, employee code,
                performance cycle, evaluation status
                and remaining time.
            </p>

            <p>
                Approval level evaluations also display
                their percentage contribution to the
                employee's performance result.
            </p>

            <p>
                Tap <strong>Evaluate</strong> to open
                an available evaluation.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the Evaluations module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/evaluations/evaluations-overview-1.png"
                    alt="Evaluations overview screenshot 1">

                <img src="images/evaluations/evaluations-overview-2.png"
                    alt="Evaluations overview screenshot 2">

            </div>


        </section>

        <!-- <section class="module-actions">

            <h3>What can you do here?</h3>

            <h4>How to Start an Evaluation</h4>

            <p class="mobile-reference-text">

                To learn how to complete an evaluation,
                refer to this guide:

                <button class="mobile-reference-link"
                        type="button"
                        onclick="showMobileSelfEvaluationGuide(true)">

                    How to Complete a Self-Evaluation

                    <svg viewBox="0 0 24 24" aria-hidden="true">

                        <path d="M13 3H21V11"/>
                        <path d="M21 3L10 14"/>
                        <path d="M10 3H4V20H21V14"/>

                    </svg>

                </button>

            </p>

        </section> -->

    `);

}
