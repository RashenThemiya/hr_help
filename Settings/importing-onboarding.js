// Onboarding Import Guide
function showOnboardingImportGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Import Employee Onboarding Data</h2>

                <p>
                    Follow these steps to prepare,
                    download, and upload onboarding data in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-onboarding-import">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Onboarding Import</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select the
                        Onboarding Import tab.
                    </p>

                    <p>
                        You will see the Onboarding Excel Import section.
                    </p>

                    <img
                        src="../image2/onboarding-import-01.png"
                        alt="Open Onboarding Import"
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
                    <span>Choose the Workbook Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select how much information
                        you want to include in the workbook.
                    </p>

                    <p>
                        <strong>Complete workbook</strong> –
                        Includes all available onboarding modules.
                    </p>

                    <p>
                        <strong>Selected modules</strong> –
                        Allows you to choose only the modules
                        you need in the workbook.
                    </p>

                    <img
                        src="../image2/onboarding-import-02.png"
                        alt="Choose onboarding workbook type"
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
                    <span>Select Modules if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you select Selected modules
                        as the workbook type,
                        the available onboarding modules will appear.
                    </p>

                    <p>
                        Select only the modules
                        you want to include in the Excel workbook.
                    </p>

                    <p>
                        The generated workbook will contain
                        only the sections you selected.
                    </p>

                    <img
                        src="../image2/onboarding-import-03.png"
                        alt="Select onboarding modules"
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
                    <span>Choose the Employee Scope</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select which employees
                        should be included in the workbook.
                    </p>

                    <p>
                        The available options are:
                    </p>

                    <ul class="criterion-type-list">

                        <li>
                            <strong>All employees</strong>
                        </li>

                        <li>
                            <strong>Select employees</strong>
                        </li>

                        <li>
                            <strong>Custom employee IDs</strong>
                        </li>

                    </ul>

                    <img
                        src="../image2/onboarding-import-04.png"
                        alt="Choose employee scope"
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
                    <span>Select Employees if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you choose Select employees,
                        a list of employees will appear.
                    </p>

                    <p>
                        Use the search field if needed,
                        then select the employees
                        you want to include.
                    </p>

                    <img
                        src="../image2/onboarding-import-05.png"
                        alt="Select employees for onboarding workbook"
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
                    <span>Enter Custom Employee IDs if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you choose Custom employee IDs,
                        enter the required Employee IDs
                        in the provided field.
                    </p>

                    <p>
                        The IDs can be separated using
                        commas, spaces, or new lines.
                    </p>

                    <img
                        src="../image2/onboarding-import-06.png"
                        alt="Enter custom employee IDs"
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
                    <span>Download the Workbook</span>
                </summary>

                <div class="step-details">

                    <p>
                        After selecting the workbook type,
                        employee scope, and required options,
                        click the Download workbook button.
                    </p>

                    <p>
                        The system will generate the Excel workbook
                        based on your selections.
                    </p>

                    <img
                        src="../image2/onboarding-import-07.png"
                        alt="Download onboarding workbook"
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
                    <span>Open Validate and Import</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the workbook,
                        move to the Validate and import section.
                    
                        You will see an area where
                        you can upload an .xlsx file.
                    </p>

                    <p>
                        Drag the completed Excel workbook
                        into the upload area,
                        or click the area to browse
                        and select the file.
                    </p>

                    <p>
                        The workbook can then be used
                        for the validation and import process.
                    </p>


                    <img
                        src="../image2/onboarding-import-08.png"
                        alt="Open validate and import section"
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


           


        </section>
    `;
}