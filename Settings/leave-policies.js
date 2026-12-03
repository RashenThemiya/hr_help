// Display the Add Leave Policy guide
function showAddLeavePoliciesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a New Leave Policy</h2>

                <p>
                    Follow these steps to create a new leave policy in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-leave-policies">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Go to Settings → Leave Policies</span>
                </summary>

                <div class="step-details">

                    <p>
                        Open Settings, select the Leave Policies tab,
                        and find the New Leave Policy section.
                    </p>

                    <img
                        src="../image2/leave-policies-01.png"
                        alt="VAura leave policy form"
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
                    <span>Enter the Policy Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the new leave policy.
                    </p>

                    <img
                        src="../image2/leave-policies-02.png"
                        alt="enter suitable name"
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
                    <span>Select the Leave Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the leave type you want to use for this policy.
                    </p>

                    <img
                        src="../image2/leave-policies-03.png"
                        alt="select type"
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
                    <span>Enter the Monthly Leave Days</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter how many leave days are allowed per month.
                    </p>

                    <img
                        src="../image2/leave-policies-04.png"
                        alt="Dates per month"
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
                    <span>Enter the Yearly Leave Days</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter how many leave days are allowed per year.
                    </p>

                    <img
                        src="../image2/leave-policies-05.png"
                        alt="Dates per year"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down the form and select the options
                        you want by ticking the required checkboxes.
                    </p>

                    <img
                        src="../image2/leave-policies-06.png"
                        alt="select options"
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
                    <span>Create the Leave Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add button to create the leave policy.
                    </p>

                    <img
                        src="../image2/leave-policies-07.png"
                        alt="click add button"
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
                    <span>Confirm the New Leave Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Check the leave policy list and confirm that
                        your new leave policy appears successfully.
                    </p>

                    <img
                        src="../image2/leave-policies-08.png"
                        alt="check leave policy appears"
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
                    <span>View, Edit, or Remove a Leave Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to view the leave policy
                        in read-only mode, edit it, or remove it.
                    </p>

                    <img
                        src="../image2/leave-policies-09.png"
                        alt="Edit policy"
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
                    Watch this video to see how to add and edit designationt.
                </p>

                <video controls preload="metadata" playsinline>

                    <source
                        src="../videos/.mp4"
                        type="video/mp4"
                    >

                    Your browser does not support video playback.

                </video>

            </div>


        </section>
    `;
}