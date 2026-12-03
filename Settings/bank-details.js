// Bank Details Guide
function showManageBankDetailsGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add and Manage Bank Details</h2>

                <p>
                    Follow these steps to create and manage
                    banks and branches in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-bank-details">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Bank Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select the Bank Details tab.
                    </p>

                    <p>
                        You can see the existing banks on the left
                        and the Create Bank form on the right.
                    </p>

                    <img
                        src="../image2/bank-details-01.png"
                        alt="Open Bank Details"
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
                    <span>Enter the Bank Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name
                        for the new bank.
                    </p>

                    <img
                        src="../image2/bank-details-02.png"
                        alt="Enter bank name"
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
                    <span>Enter the Bank Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable code
                        for the bank.
                    </p>

                    <img
                        src="../image2/bank-details-03.png"
                        alt="Enter bank code"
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
                    <span>Create the Bank</span>
                </summary>

                <div class="step-details">

                    <p>
                        After entering the required details,
                        click the Create Bank button.
                    </p>

                    <img
                        src="../image2/bank-details-04.png"
                        alt="Create bank"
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
                    <span>Confirm the New Bank</span>
                </summary>

                <div class="step-details">

                    <p>
                        After the bank is created successfully,
                        it will appear in the Banks list.
                    </p>

                    <p>
                        You can also use the available action buttons
                        to manage the bank.
                    </p>

                    <img
                        src="../image2/bank-details-05.png"
                        alt="New bank successfully created"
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
                    <span>Open the Branch Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the branch option for the bank
                        to open the branch management window.
                    </p>

                    <p>
                        Here, you can create branches
                        under the selected bank.
                    </p>

                    <img
                        src="../image2/bank-details-06.png"
                        alt="Open bank branch section"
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
                    <span>Enter the Branch Name and Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable Branch Name
                        and Branch Code.
                    </p>

                    <img
                        src="../image2/bank-details-07.png"
                        alt="Enter branch name and code"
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
                    <span>Enter the SWIFT Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the SWIFT Code
                        for the branch.
                    </p>

                    <p>
                        The SWIFT Code identifies the bank or branch
                        for financial transactions.
                    </p>

                    <img
                        src="../image2/bank-details-08.png"
                        alt="Enter branch SWIFT code"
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
                    <span>Create the Branch</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the branch details,
                        click the Create Branch button.
                    </p>

                    <img
                        src="../image2/bank-details-09.png"
                        alt="Create bank branch"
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
                    <span>View the Created Branch</span>
                </summary>

                <div class="step-details">

                    <p>
                        The newly created branch will appear
                        under the selected bank.
                    </p>

                    <p>
                        You can also view the branch details
                        in this section.
                    </p>

                    <img
                        src="../image2/bank-details-10.png"
                        alt="View created bank branch"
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


            <!-- Step 11 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">11</span>
                    <span>Edit a Branch</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Edit button
                        for the branch.
                    </p>

                    <p>
                        The existing branch details
                        will load into the form.
                    </p>

                    <p>
                        Make the required changes
                        and click the Update Branch button.
                    </p>

                    <img
                        src="../image2/bank-details-11.png"
                        alt="Edit bank branch"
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


            


            <!-- Step 12 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">12</span>
                    <span>Open Bulk Import</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to add multiple banks
                        and branches together,
                        click the Bulk Import button.
                    </p>

                    <img
                        src="../image2/bank-details-13.png"
                        alt="Open bank bulk import"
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


            <!-- Step 13 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">13</span>
                    <span>Download the Excel Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        Download the provided Excel template.
                    </p>

                    <p>
                        It comes filled in with your existing 
                        banks and branches, plus an Instructions sheet. 
                        Edit those rows or add new ones - matching 
                        rows are updated, not duplicated.
                    </p>

                    <img
                        src="../image2/bank-details-14.png"
                        alt="Download bank import Excel template"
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


            <!-- Step 14 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">14</span>
                    <span>Upload and Validate the Workbook</span>
                </summary>

                <div class="step-details">

                    <p>
                        Upload the completed Excel workbook.
                    </p>

                    <p>
                        Use the available validation option
                        to check the workbook before importing the data.
                    </p>

                    <img
                        src="../image2/bank-details-15.png"
                        alt="Upload and validate bank import workbook"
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