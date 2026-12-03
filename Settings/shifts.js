// Shift Guide
function showAddShiftGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Shift</h2>

                <p>
                    Follow these steps to create and manage
                    a shift in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-shifts">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Shifts</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select the Shifts tab.
                        Find the shift creation form.
                    </p>

                    <img
                        src="../image2/shift-01.png"
                        alt="Open Shifts"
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
                    <span>Enter the Shift Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the shift.
                    </p>

                    <img
                        src="../image2/shift-02.png"
                        alt="Enter shift name"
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
                    <span>Set the Start and End Time</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the Start Time and End Time.
                    </p>

                    <p>
                        These values define the scheduled
                        working hours of the shift.
                    </p>

                    <img
                        src="../image2/shift-03.png"
                        alt="Set shift start and end time"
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
                    <span>Set the Start Grace Times</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter values for Before Start Grace
                        and After Start Grace in minutes.
                    </p>

                    <p>
                        <strong>Before Start Grace</strong> –
                        The allowed time before the scheduled start time.
                    </p>

                    <p>
                        <strong>After Start Grace</strong> –
                        The allowed time after the scheduled start time.
                    </p>

                    <img
                        src="../image2/shift-04.png"
                        alt="Set shift start grace times"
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
                    <span>Set the End Grace Times</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter values for Before End Grace
                        and After End Grace in minutes.
                    </p>

                    <p>
                        <strong>Before End Grace</strong> –
                        The allowed time before the official end time.
                    </p>

                    <p>
                        <strong>After End Grace</strong> –
                        The extra allowed time after the shift ends.
                    </p>

                    <img
                        src="../image2/shift-05.png"
                        alt="Set shift end grace times"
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
                    <span>Enter Full Day Minutes</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the required value
                        for Full Day Minutes.
                    </p>

                    <img
                        src="../image2/shift-06.png"
                        alt="Enter full day minutes"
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
                    <span>Select Overnight Shift if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        Turn on the Overnight Shift option
                        if the shift continues into the next day.
                    </p>

                    <img
                        src="../image2/shift-07.png"
                        alt="Select overnight shift"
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
                    <span>Create the Shift</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Create Shift button.
                    </p>

                    <img
                        src="../image2/shift-08.png"
                        alt="Create shift"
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
                    <span>Confirm the New Shift</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the shift is created successfully,
                        it will appear next to the form.
                    </p>

                    <p>
                        You can also see important information
                        about the shift in this section.
                    </p>

                    <img
                        src="../image2/shift-09.png"
                        alt="New shift successfully created"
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


            <!-- Step 10 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">10</span>
                    <span>Edit or Remove a Shift</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons
                        to edit or remove an existing shift.
                    </p>

                    <img
                        src="../image2/shift-10.png"
                        alt="Edit or remove shift"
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