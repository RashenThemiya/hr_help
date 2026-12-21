// Display the Add Designation guide
function showAddDesignationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a New Designation</h2>

                <p>
                    Follow these steps to create a new designation in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-designations">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Go to Settings → Designations</span>
                </summary>

                <div class="step-details">

                    <p>
                        Open Settings and select the Designations tab.
                    </p>

                    <img
                        src="../image2/designation-01.png"
                        alt="VAura designation first step"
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
                    <span>Enter the Designation Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the new designation.
                    </p>


                     <img
                        src="../image2/designation-02.png"
                        alt="New Designation Name"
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
                    <span>Select the Hierarchy Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the hierarchy level that should be
                        assigned to the designation.The levels range
                         from "Lower" to "Senior," depending on 
                         the level assigned to the user.
                    </p>

                    <img
                        src="../image2/designation-03.png"
                        alt="select Hierarchy Level"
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
                    <span>Select the Occupation Classification Grade</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the suitable occupation classification
                        grade for the designation.We can only add a 
                        number with a maximum of three digits here.
                    </p>

                    <img
                        src="../image2/designation-04.png"
                        alt="Add Occupation Grade"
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
                    <span>Create the Designation</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the create or save button to add
                        the new designation.
                    </p>

                    <img
                        src="../image2/designation-05.png"
                        alt="Click Add button"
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
                    <span>Confirm the new designation appears in the list </span>
                </summary>

                <div class="step-details">

                    <p>
                        Check the new designation successfully created in the Designation list.
                        
                    </p>

                    <img
                        src="../image2/designation-06.png"
                        alt="Click Add button"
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
                    <span>Edit or Remove a Designation. </span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to edit or delete a designation, use these buttons.   
                    </p>

                    <img
                        src="../image2/designation-07.png"
                        alt="Click Add button"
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