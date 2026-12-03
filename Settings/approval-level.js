// Display the Add Approval Level guide
function showAddApprovalLevelGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Approval Level</h2>

                <p>
                    Follow these steps to create a new approval level in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-approval-levels">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Go to Settings → Approval Levels</span>
                </summary>

                <div class="step-details">

                    <p>
                        Open Settings, select the Approval Levels tab,
                        and find the New Approval Level form.
                    </p>

                    <img
                        src="../image2/approval-level-01.png"
                        alt="Approval Level form"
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
                    <span>Enter the Display Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable display name for the approval level.
                    </p>

                    <img
                        src="../image2/approval-level-02.png"
                        alt="Enter approval level display name"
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
                    <span>Enter the Approval Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the approval level.
                        This is displayed based on the level assigned
                        to the user in the approval chain.
                    </p>

                    <img
                        src="../image2/approval-level-03.png"
                        alt="Enter approval level"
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
                    <span>Select the Request Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select and tick the request types where
                        this approval level should be used.
                    </p>

                    <img
                        src="../image2/approval-level-04.png"
                        alt="Select request types"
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
                    <span>Select Final Approval if Required</span>
                </summary>

                <div class="step-details">

                    <p>
                        Tick Final Approval if this approval level
                        should be the final step in the approval chain.
                        This level will have final approval authority.
                    </p>

                    <img
                        src="../image2/approval-level-05.png"
                        alt="Final approval option"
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
                    <span>Keep the Approval Level Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option selected if this approval level
                        should be used in the approval chain.
                        If it is turned off, this approval level will be skipped.
                    </p>

                    <img
                        src="../image2/approval-level-06.png"
                        alt="Active approval level option"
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
                    <span>Click the Add Button</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add button to create the approval level.
                    </p>

                    <img
                        src="../image2/approval-level-07.png"
                        alt="Add approval level button"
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
                    <span>Confirm the New Approval Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        Check the approval level chain and confirm that
                        the new approval level appears successfully.
                    </p>

                    <img
                        src="../image2/approval-level-08.png"
                        alt="New approval level in approval chain"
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


            <!-- Step 9 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">9</span>
                    <span>Edit or Remove an Approval Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove an existing approval level.
                    </p>

                    <img
                        src="../image2/approval-level-09.png"
                        alt="Edit or remove approval level"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- Video Tutorial -->
            <div class="video-tutorial">

                <h3>Video Tutorial</h3>

                <p>
                    Watch this video to see how to create
                    and manage approval levels.
                </p>

                <video controls preload="metadata" playsinline>

                    <source
                        src="../videos/approval-level-tutorial.mp4"
                        type="video/mp4"
                    >

                    Your browser does not support video playback.

                </video>

            </div>


        </section>
    `;
}