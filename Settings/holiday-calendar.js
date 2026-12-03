// Holiday Calendar Guide
function showAssignHolidayGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Assign a Holiday</h2>

                <p>
                    Follow these steps to assign and manage
                    holidays in the VAura Holiday Calendar.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-holiday-calendar">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Holiday Calendar</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select the Holiday Calendar tab.
                        Find the Holiday Calendar interface.
                    </p>

                    <img
                        src="../image2/holiday-calendar-01.png"
                        alt="Open Holiday Calendar"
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
                    <span>Select a Date</span>
                </summary>

                <div class="step-details">

                    <p>
                        First, select a date from the calendar
                        and click it.
                    </p>

                    <p>
                        The selected date will appear
                        at the top of the Add Holiday form.
                    </p>

                    <img
                        src="../image2/holiday-calendar-02.png"
                        alt="Select a date in Holiday Calendar"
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
                    <span>Select the Holiday Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable Holiday Type
                        from the available options.
                    </p>

                    <img
                        src="../image2/holiday-calendar-03.png"
                        alt="Select Holiday Type"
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
                    <span>Add a Description</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable description or note
                        for the holiday.
                    </p>

                    <p>
                        This description can help identify
                        the holiday in the calendar.
                    </p>

                    <img
                        src="../image2/holiday-calendar-04.png"
                        alt="Enter Holiday description"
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
                    <span>Select Recurring Holiday if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you select Recurring Holiday,
                        the holiday will repeat on the same date every year.
                    </p>

                    <p>
                        Use this option only when the holiday
                        should repeat annually.
                    </p>

                    <img
                        src="../image2/holiday-calendar-05.png"
                        alt="Select Recurring Holiday"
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
                    <span>Add the Holiday</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required details,
                        click the Add Holiday button.
                    </p>

                    <img
                        src="../image2/holiday-calendar-06.png"
                        alt="Add Holiday"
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
                    <span>Confirm the Holiday</span>
                </summary>

                <div class="step-details">

                    <p>
                        After the holiday is added successfully,
                        it will appear in the calendar.
                    </p>

                    <p>
                        Holidays are displayed using different colors,
                        which makes them easier to identify.
                    </p>

                    <img
                        src="../image2/holiday-calendar-07.png"
                        alt="Holiday successfully added to calendar"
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
                    <span>View Holiday Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click a date in the calendar
                        to view the holiday details for that date.
                    </p>

                    <img
                        src="../image2/holiday-calendar-08.png"
                        alt="View Holiday details"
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