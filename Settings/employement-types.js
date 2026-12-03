// Employment Type Guide
function showAddEmploymentTypeGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a New Employment Type</h2>

                <p>
                    Follow these steps to create and manage
                    employment types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-employment-types">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Employment Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Employment Types.
                        Find the New Employment Type form.
                    </p>

                    <img
                        src="../image2/employment-type-01.png"
                        alt="Open Employment Types"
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
                    <span>View the Default Employment Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        The system provides several Employment Types
                        by default.
                    </p>

                    <p>
                        You can use the available action buttons
                        to edit or remove an existing Employment Type.
                    </p>

                    <p>
                        To create a new Employment Type,
                        continue with the following steps.
                    </p>

                    <img
                        src="../image2/employment-type-02.png"
                        alt="View default Employment Types"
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
                    <span>Enter the Employment Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name
                        for the new Employment Type.
                    </p>

                    <img
                        src="../image2/employment-type-03.png"
                        alt="Enter Employment Type name"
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
                    <span>Enter the Employment Type Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable code
                        for the Employment Type.
                    </p>

                    <img
                        src="../image2/employment-type-04.png"
                        alt="Enter Employment Type code"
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
                    <span>Add a Description</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable description
                        for the Employment Type.
                    </p>

                    <img
                        src="../image2/employment-type-05.png"
                        alt="Enter Employment Type description"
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
                    <span>Keep the Employment Type Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option turned on
                        so the Employment Type is available for use.
                    </p>

                    <img
                        src="../image2/employment-type-06.png"
                        alt="Keep Employment Type active"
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
                    <span>Add the Employment Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add Type button.
                    </p>

                    <img
                        src="../image2/employment-type-07.png"
                        alt="Add new Employment Type"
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


            <!-- Step 8 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">8</span>
                    <span>Confirm the New Employment Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the Employment Type is created successfully,
                        it will appear in the Employment Types list.
                    </p>

                    <img
                        src="../image2/employment-type-08.png"
                        alt="New Employment Type successfully added"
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
}