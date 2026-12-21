
//----------------------------------------------------------------------------------.
//This is main tabs in payroll section------>>>>>>>

// Payroll Configuration Guide
function showPayrollConfigurationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Payroll Configuration</h2>

                <p>
                    Select a payroll configuration option to view its guide.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll">
                ← Back
            </button>

        </div>


            <div class="payroll-config-list">

                <button class="payroll-config-item" data-guide="deduction-types">
                    <span class="config-dot"></span>
                    <span>Deduction Types</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="delay-configuration">
                    <span class="config-dot"></span>
                    <span>Delay Configuration</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="early-leave-configuration">
                    <span class="config-dot"></span>
                    <span>Early Leave Configuration</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="earning-types">
                    <span class="config-dot"></span>
                    <span>Earning Types</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="monthly-tax">
                    <span class="config-dot"></span>
                    <span>Monthly Tax</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="no-pay-types">
                    <span class="config-dot"></span>
                    <span>No-Pay Types</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="attendance-no-pay-policy">
                    <span class="config-dot"></span>
                    <span>Attendance No-Pay Policy</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="special-earning-tax">
                    <span class="config-dot"></span>
                    <span>Special Earning Tax</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="overtime-configuration">
                    <span class="config-dot"></span>
                    <span>Overtime Configuration</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="reimbursement-types">
                    <span class="config-dot"></span>
                    <span>Reimbursement Types</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="special-earning-types">
                    <span class="config-dot"></span>
                    <span>Special Earning Types</span>
                    <span class="config-arrow">›</span>
                </button>

                <button class="payroll-config-item" data-guide="statutory-contribution-types">
                    <span class="config-dot"></span>
                    <span>Statutory Contribution Types</span>
                    <span class="config-arrow">›</span>
                </button>

            </div>
    `;
}

// Payroll Currencies Guide
function showPayrollCurrenciesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add and Manage Payroll Currencies</h2>

                <p>
                    Follow these steps to add and manage payroll currencies in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Payroll Currencies</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, and click Payroll Currencies.
                        Find the currency form.
                    </p>

                    <p>
                        You can also see one currency already added next to the form.
                        This is the system default currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-01.png"
                        alt="Open Payroll Currencies"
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
                    <span>Enter the Currency Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the currency code for the new currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-02.png"
                        alt="Enter currency code"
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
                    <span>Enter the Currency Symbol</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the symbol used for this currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-03.png"
                        alt="Enter currency symbol"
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
                    <span>Enter the Currency Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the full name of the currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-04.png"
                        alt="Enter currency name"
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
                    <span>Set the Decimal Places</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the number of decimal places used for this currency.
                        The system provides a default value of 2.
                    </p>

                    <img
                        src="../image2/payroll-currency-05.png"
                        alt="Set currency decimal places"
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
                    <span>Keep the Currency Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option enabled.
                        An active currency is available for employee
                        and payroll run assignments.
                    </p>

                    <img
                        src="../image2/payroll-currency-06.png"
                        alt="Keep the currency active"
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
                    <span>Add the Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add Currency button.
                    </p>

                    <img
                        src="../image2/payroll-currency-07.png"
                        alt="Add the new payroll currency"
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
                    <span>Confirm the Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Yes, Create to confirm.
                    </p>

                    <img
                        src="../image2/payroll-currency-08.png"
                        alt="Confirm payroll currency creation"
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
                    <span>Confirm the New Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the currency is created successfully,
                        it will appear below the default currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-09.png"
                        alt="New payroll currency displayed"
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
                    <span>View, Edit, or Remove a Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the dropdown icon to view more information
                        about the currency.
                    </p>

                    <p>
                        You can also use the available action icons
                        to edit or remove the currency.
                    </p>

                    <img
                        src="../image2/payroll-currency-10.png"
                        alt="View edit or remove a payroll currency"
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
                    <span>Manage the Default Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        The default currency can also be viewed and edited
                        in the same way.
                    </p>

                    <p>
                        However, the system default currency cannot be removed.
                    </p>

                    <img
                        src="../image2/payroll-currency-11.png"
                        alt="Manage the default payroll currency"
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

// Overview Order Guide
function showPayrollOverviewOrderGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Payroll Overview Order</h2>

                <p>
                    Follow these steps to manage the order of payroll overview groups and columns.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll">
                ← Back
            </button>

        </div>


        <!-- Important Information -->
        <section class="overview-info-box">

            <div class="overview-info-title">
                <span class="overview-info-icon">i</span>
                <h3>Important Information</h3>
            </div>

            <p>
                Any changes you make here will appear in the final Payroll Run table.
                To see the updated layout, you need to complete a Payroll Run.
            </p>

            <p>
                Click the button below to view the Payroll Run guide
                and find an example of the final table in the guide steps.
            </p>

            <button
                class="overview-payroll-run-button"
                data-guide="payroll-run-guide"
            >
                View Payroll Run Steps
                <span>›</span>
            </button>

        </section>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Overview Order</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll,
                        and click Overview Order.
                        Find the Payroll Overview Layout.
                    </p>

                    <img
                        src="../image2/payroll-overview-order-01.png"
                        alt="Open Payroll Overview Order"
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
                    <span>Understand the Payroll Overview Layout</span>
                </summary>

                <div class="step-details">

                    <p>
                        The Payroll Overview Layout allows you to change
                        the order of the groups and the columns inside each group.
                    </p>

                    <p>
                        The layout groups are added by the system by default.
                        Columns are added automatically when related payroll
                        configurations are created.
                    </p>

                    <img
                        src="../image2/payroll-overview-order-02.png"
                        alt="Payroll Overview Layout groups and columns"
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
                    <span>Rearrange Groups and Columns</span>
                </summary>

                <div class="step-details">

                    <p>
                        Rearrange groups and columns by dragging them
                        or by using the available arrow buttons.
                    </p>

                    <p>
                        The total column for each group always remains
                        fixed at the end of that group.
                    </p>

                    <p>
                        The order you set here will appear in the final
                        Payroll Run table.
                    </p>

                    <img
                        src="../image2/payroll-overview-order-03.png"
                        alt="Rearrange payroll overview groups and columns"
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

// Payslip Structure Guide
function showPayslipStructureGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Payslip Structure</h2>

                <p>
                    Follow these steps to create and manage the payslip structure in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll">
                ← Back
            </button>

        </div>


        <!-- Important Information -->
        <section class="payslip-info-box">

            <div class="payslip-info-title">
                <span class="payslip-info-icon">i</span>
                <h3>Important Information</h3>
            </div>

            <p>
                The payslip structure you create here will appear in the Payroll Run.
            </p>

        </section>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Payslip Structure</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll,
                        and click the Payslip Structure tab.
                        Find the Payslip Structure section.
                    </p>

                    <img
                        src="../image2/payslip-structure-01.png"
                        alt="Open Payslip Structure"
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
                    <span>Create a New Structure</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Create Structure button.
                    </p>

                    <img
                        src="../image2/payslip-structure-02.png"
                        alt="Click Create Structure"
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
                    <span>Open the Payslip Builder</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Create Structure,
                        the Payslip Structure builder will open.
                    </p>

                    <img
                        src="../image2/payslip-structure-03.png"
                        alt="Open the Payslip Structure builder"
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
                    <span>Build Your Payslip</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available functions and options
                        to create your own payslip structure.
                    </p>

                    <img
                        src="../image2/payslip-structure-04.png"
                        alt="Build the payslip structure"
                    >

                    <div class="step-navigation">

                        <button class="step-nav-button prev-step">
                            ← Back
                        </button>

                    </div>

                    <div class="step-navigation first-step-nav">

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
                    <span>Create the Payslip Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        After creating your payslip structure,
                        click the <strong>Create Template</strong> button.
                    </p>

                    <img
                        src="../image2/payslip-structure-05.png"
                        alt="Create the payslip template"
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
                    <span>Confirm the Created Payslip</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the template is created successfully,
                        the payslip will appear on the screen.
                    </p>

                    <img
                        src="../image2/payslip-structure-06.png"
                        alt="Created payslip displayed"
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
                    <span>Manage the Payslip Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to activate,
                        deactivate, edit, or delete the payslip template.
                    </p>

                    <img
                        src="../image2/payslip-structure-07.png"
                        alt="Manage the payslip template"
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
                    <span>Edit an Existing Payslip</span>
                </summary>

                <div class="step-details">

                    <p>
                        This is an important part of the Payslip Structure section.
                        Click the Edit button to open the existing payslip in the editor.
                    </p>

                    <p>
                        You can then make changes to the existing payslip structure.
                    </p>

                    <img
                        src="../image2/payslip-structure-08.png"
                        alt="Edit an existing payslip"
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
                    <span>Save a New Payslip Version</span>
                </summary>

                <div class="step-details">

                    <p>
                        After editing the payslip, you can save the updated design
                        as a new version, such as Version 2.
                    </p>

                    <p>
                        Think of this as a new version of your existing payslip.
                        You can continue creating new versions whenever the payslip
                        is updated in the future.
                    </p>

                    <img
                        src="../image2/payslip-structure-09.png"
                        alt="Save the payslip as a new version"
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
                    <span>View Payslip Versions</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the middle section of the payslip to open the version details.
                    </p>

                    <p>
                        You can see all saved versions of the payslip in this section.
                    </p>

                    <img
                        src="../image2/payslip-structure-10.png"
                        alt="View saved payslip versions"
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
                    <span>Open or View a Payslip Version</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to view each payslip version
                        or open it in the editor.
                    </p>

                    <img
                        src="../image2/payslip-structure-11.png"
                        alt="View or edit a payslip version"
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
                    <span>Open Employee Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Employees button to open the employee assignment section.
                    </p>

                    <p>
                        From here, you can assign employees to the payslip
                        and to its available versions.
                    </p>

                    <p>
                        Click the Assign button to continue.
                    </p>

                    <img
                        src="../image2/payslip-structure-12.png"
                        alt="Open employee assignment for the payslip"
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
                    <span>Select Employees to Assign</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the employees you want to assign
                        by ticking their checkboxes.
                    </p>

                    <p>
                        After selecting the required employees,
                        click the Assign button.
                    </p>

                    <img
                        src="../image2/payslip-structure-13.png"
                        alt="Select employees for the payslip"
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
                    <span>Confirm Employee Assignment</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Assign button again to confirm
                        the employee assignment.
                    </p>

                    <img
                        src="../image2/payslip-structure-14.png"
                        alt="Confirm employee assignment"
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


            <!-- Step 15 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">15</span>
                    <span>Confirm Assigned Employees</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the assignment is completed successfully,
                        the selected employees will be assigned to the payslip.
                    </p>

                    <img
                        src="../image2/payslip-structure-15.png"
                        alt="Employees successfully assigned to the payslip"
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


//----------------------------------------------------------------------------------.
//These are sub tabs in payroll configuration section---->>>>>>>

// Deduction Types Guide
function showDeductionTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Deduction Type</h2>

                <p>
                    Follow these steps to create and manage deduction types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Deduction Types Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Open Payroll Configuration, select Deduction Types,
                        and find the New Deduction Type form.
                    </p>

                    <img
                        src="../image2/deduction-type-01.png"
                        alt="Open the Deduction Types section"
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
                    <span>Enter the Deduction Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the deduction type.
                    </p>

                    <img
                        src="../image2/deduction-type-02.png"
                        alt="Enter deduction type name"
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
                    <span>Add a Description</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a short and suitable description
                        for the deduction type.
                    </p>

                    <img
                        src="../image2/deduction-type-03.png"
                        alt="Enter deduction type description"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Review the available options and enable the ones
                        that are suitable for this deduction type.
                    </p>

                    <img
                        src="../image2/deduction-type-04.png"
                        alt="Select deduction type options"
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
                    <span>Add the Deduction Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add Deduction Type button.
                    </p>

                    <img
                        src="../image2/deduction-type-05.png"
                        alt="Add Deduction Type button"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Yes to confirm and create the deduction type.
                    </p>

                    <img
                        src="../image2/deduction-type-06.png"
                        alt="Confirm deduction type creation"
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
                    <span>Confirm the New Deduction Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the deduction type was created successfully,
                        it will appear in the Deduction Types list.
                    </p>

                    <img
                        src="../image2/deduction-type-07.png"
                        alt="New deduction type displayed in the list"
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
                    <span>Edit or Remove a Deduction Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove an existing deduction type.
                    </p>

                    <img
                        src="../image2/deduction-type-08.png"
                        alt="Edit or remove deduction type"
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
                    <span>Understand One-Time Deductions</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the deduction is shown as "One-Time",
                        it means the deduction is applied only to the relevant
                        payroll run and is not automatically repeated
                        in future payroll runs.
                    </p>

                    <img
                        src="../image2/deduction-type-09.png"
                        alt="One-Time deduction type"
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


            <!-- Special Point -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">10</span>
                    <span>Make the Deduction Recurring</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want this deduction to be included in every
                        payroll run from the date it is created onward,
                        enable the Recurring option.
                    </p>

                    <p>
                        When Recurring is enabled, the deduction can be
                        applied to future payroll runs instead of being
                        treated as a one-time deduction.
                    </p>

                    <img
                        src="../image2/deduction-type-10.png"
                        alt="Enable the Recurring option"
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

// Delay Configuration Guide
function showDelayConfigurationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Configure Delay Settings</h2>

                <p>
                    Follow these steps to create and manage a delay configuration in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Delay Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, open Payroll Configuration,
                        and click the Delay Configuration tab.
                        Find the New Delay Configuration form.
                    </p>

                    <img
                        src="../image2/delay-configuration-01.png"
                        alt="Open Delay Configuration"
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
                    <span>Enter the Maximum Late Minutes</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum number of late minutes allowed per day.
                    </p>

                    <img
                        src="../image2/delay-configuration-02.png"
                        alt="Enter maximum late minutes"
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
                    <span>Enter Penalty Minutes Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the number of penalty minutes for each cycle.
                        Keep this value lower than the maximum daily late limit.
                    </p>

                    <img
                        src="../image2/delay-configuration-03.png"
                        alt="Enter penalty minutes per cycle"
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
                    <span>Enter the Maximum Period</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum period in minutes.
                        This is the maximum cumulative late time allowed
                        before a full-day penalty is applied.
                    </p>

                    <img
                        src="../image2/delay-configuration-04.png"
                        alt="Enter maximum period"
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
                    <span>Enter the Rate Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the amount to be deducted for each penalty cycle.
                    </p>

                    <img
                        src="../image2/delay-configuration-05.png"
                        alt="Enter rate per cycle"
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
                    <span>Save the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save Configuration button.
                    </p>

                    <img
                        src="../image2/delay-configuration-06.png"
                        alt="Save delay configuration"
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
                    <span>Confirm the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to save the delay configuration.
                    </p>

                    <img
                        src="../image2/delay-configuration-07.png"
                        alt="Confirm delay configuration"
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
                    <span>Confirm the Delay Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the configuration is saved successfully,
                        the delay policy will appear next to the form.
                    </p>

                    <img
                        src="../image2/delay-configuration-08.png"
                        alt="Delay policy displayed"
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
                    <span>Edit or Remove the Delay Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove the delay configuration.
                    </p>

                    <img
                        src="../image2/delay-configuration-09.png"
                        alt="Edit or remove delay configuration"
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

// Early Leave Configuration Guide
function showEarlyLeaveConfigurationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Configure Early Leave Settings</h2>

                <p>
                    Follow these steps to create and manage an early leave configuration in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Early Leave Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, open Payroll Configuration,
                        and click the Early Leave Configuration tab.
                        Find the New Early Leave Configuration form.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-01.png"
                        alt="Open Early Leave Configuration"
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
                    <span>Enter the Maximum Daily Limit</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum number of early leave minutes allowed per day.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-02.png"
                        alt="Enter maximum daily early leave limit"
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
                    <span>Enter Minutes Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the number of early leave minutes for each penalty cycle.
                        A penalty is applied for every cycle reached.
                        Keep this value lower than the maximum daily limit.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-03.png"
                        alt="Enter early leave minutes per cycle"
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
                    <span>Enter the Maximum Period</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum period in minutes.
                        This is the maximum cumulative early leave time allowed
                        before a full-day penalty is applied.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-04.png"
                        alt="Enter maximum early leave period"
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
                    <span>Enter the Rate Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the amount to be deducted for each penalty cycle.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-05.png"
                        alt="Enter early leave rate per cycle"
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
                    <span>Save the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save Configuration button.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-06.png"
                        alt="Save early leave configuration"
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
                    <span>Confirm the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to save the early leave configuration.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-07.png"
                        alt="Confirm early leave configuration"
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
                    <span>Confirm the Early Leave Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the configuration is saved successfully,
                        the Early Leave Policy will appear next to the form.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-08.png"
                        alt="Early Leave Policy displayed"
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
                    <span>Edit or Remove the Early Leave Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove the Early Leave Policy.
                    </p>

                    <img
                        src="../image2/early-leave-configuration-09.png"
                        alt="Edit or remove Early Leave Policy"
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

// Earning Types Guide
function showEarningTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Earning Type</h2>

                <p>
                    Follow these steps to create and manage earning types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Earning Types Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, open Payroll Configuration,
                        and click the Earning Types tab.
                        Find the New Earning Type form.
                    </p>

                    <img
                        src="../image2/earning-type-01.png"
                        alt="Open the Earning Types section"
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
                    <span>Enter the Earning Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the earning type.
                    </p>

                    <img
                        src="../image2/earning-type-02.png"
                        alt="Enter the earning type name"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the checkboxes that are suitable for this earning type.
                    </p>

                    <ul>
                        <li>
                            <strong>Base Earning:</strong>
                            This amount can be used as a main value in salary calculations.
                        </li>

                        <li>
                            <strong>No-Pay Deduction:</strong>
                            This salary item can decrease when no-pay deductions are applied.
                        </li>

                        <li>
                            <strong>Taxable:</strong>
                            This amount is included when calculating the employee's income tax.
                        </li>

                        <li>
                            <strong>Fixed Amount:</strong>
                            A fixed amount of money is used for each payroll period.
                        </li>

                        <li>
                            <strong>Statutory Contribution:</strong>
                            If this payroll component is included for EPF/ETF,
                            the system uses the amount when calculating those fund contributions.
                        </li>

                        <li>
                            <strong>Overtime:</strong>
                            This earning type is connected to payments for extra hours
                            worked beyond normal working hours.
                        </li>
                    </ul>

                    <img
                        src="../image2/earning-type-03.png"
                        alt="Select earning type options"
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
                    <span>Save the Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save Earning Type button.
                    </p>

                    <img
                        src="../image2/earning-type-04.png"
                        alt="Save the earning type"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the earning type.
                    </p>

                    <img
                        src="../image2/earning-type-05.png"
                        alt="Confirm earning type creation"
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
                    <span>Confirm the New Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the earning type is created successfully,
                        it will appear in the Earning Types list next to the form.
                    </p>

                    <img
                        src="../image2/earning-type-06.png"
                        alt="New earning type displayed in the list"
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
                    <span>Edit or Remove an Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove an existing earning type.
                    </p>

                    <img
                        src="../image2/earning-type-07.png"
                        alt="Edit or remove an earning type"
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

// Monthly Tax Guide
function showMonthlyTaxGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Monthly Tax Slab</h2>

                <p>
                    Follow these steps to create and manage monthly tax slabs in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Monthly Tax Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, and open Payroll Configuration.
                        Click the Monthly Tax tab.
                        Then click the Add Tax Slab button in the top-right corner
                        to open the New Tax Slab form.
                    </p>

                    <img
                        src="../image2/monthly-tax-01.png"
                        alt="Open the Monthly Tax section"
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
                    <span>Enter the Tax Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-02.png"
                        alt="Enter the tax slab name"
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
                    <span>Enter the Minimum Income</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the minimum income amount for this tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-03.png"
                        alt="Enter minimum income amount"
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
                    <span>Enter the Maximum Income</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum income amount for this tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-04.png"
                        alt="Enter maximum income amount"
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
                    <span>Enter the Tax Rate</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the suitable tax rate for this tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-05.png"
                        alt="Enter the tax rate"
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
                    <span>Enter the Fixed Deduction Amount</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the fixed amount to be deducted
                        after the tax rate is applied.
                    </p>

                    <img
                        src="../image2/monthly-tax-06.png"
                        alt="Enter fixed deduction amount"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Review the available checkboxes and select
                        the options that are suitable for this tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-07.png"
                        alt="Select monthly tax slab options"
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
                    <span>Save the Tax Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save button to add the new monthly tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-08.png"
                        alt="Save the monthly tax slab"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-09.png"
                        alt="Confirm monthly tax slab creation"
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
                    <span>Confirm the New Tax Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the tax slab is created successfully,
                        it will appear in the Monthly Tax list.
                    </p>

                    <img
                        src="../image2/monthly-tax-10.png"
                        alt="New monthly tax slab displayed"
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
                    <span>Add a Sub-Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can also create a tax slab under an existing main slab.
                        Click the plus button on the main slab to add a sub-slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-11.png"
                        alt="Add a sub-slab under the main tax slab"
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
                    <span>Review the Locked Fields</span>
                </summary>

                <div class="step-details">

                    <p>
                        When adding a sub-slab under a main slab,
                        the tax name and checkbox options are locked.
                        These values are inherited from the main slab
                        and cannot be changed for the sub-slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-12.png"
                        alt="Locked fields when adding a sub-slab"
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
                    <span>Complete the Sub-Slab Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter suitable values in the available fields.
                        Then click the Save Slab button.Make sure to maintain the 
                        correct gaps between the amounts and avoid overlapping ranges with above slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-13.png"
                        alt="Complete and save sub-slab details"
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
                    <span>Confirm the Sub-Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear again.
                        Click Confirm to create the sub-slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-14.png"
                        alt="Confirm sub-slab creation"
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


            <!-- Step 15 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">15</span>
                    <span>Confirm the New Sub-Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the sub-slab is created successfully,
                        it will appear under the selected main tax slab.
                    </p>

                    <img
                        src="../image2/monthly-tax-15.png"
                        alt="Sub-slab displayed under main tax slab"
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


            <!-- Step 16 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">16</span>
                    <span>Edit or Remove Tax Slabs</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove existing tax slabs.
                    </p>

                    <img
                        src="../image2/monthly-tax-16.png"
                        alt="Edit or remove tax slabs"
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


            <!-- Step 17 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">17</span>
                    <span>Add Another Main Tax Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        To create another main tax slab,
                        click the Add Tax Slab button again
                        and complete the required details.
                    </p>

                    <img
                        src="../image2/monthly-tax-17.png"
                        alt="Add another main tax slab"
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

// No-Pay Types Guide
function showNoPayTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a No-Pay Type</h2>

                <p>
                    Follow these steps to create and manage no-pay types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the No-Pay Types Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, open Payroll Configuration,
                        and click the No-Pay Types tab.
                        Find the New No-Pay Type form.
                    </p>

                    <img
                        src="../image2/no-pay-type-01.png"
                        alt="Open the No-Pay Types section"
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
                    <span>Enter the No-Pay Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the no-pay type.
                    </p>

                    <img
                        src="../image2/no-pay-type-02.png"
                        alt="Enter the no-pay type name"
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
                    <span>Enter the Divisor Days</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the number of divisor days.
                        The system uses 30 days as the default value.
                        The divisor days are used to calculate the employee's
                        daily salary rate by dividing the monthly salary
                        by the selected number of days.
                    </p>

                    <img
                        src="../image2/no-pay-type-03.png"
                        alt="Enter divisor days"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Review the available checkboxes and select
                        the options that are suitable for this no-pay type.
                    </p>

                    <img
                        src="../image2/no-pay-type-04.png"
                        alt="Select no-pay type options"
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
                    <span>Save the No-Pay Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save No-Pay Type button.
                    </p>

                    <img
                        src="../image2/no-pay-type-05.png"
                        alt="Save the no-pay type"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the no-pay type.
                    </p>

                    <img
                        src="../image2/no-pay-type-06.png"
                        alt="Confirm no-pay type creation"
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
                    <span>Confirm the New No-Pay Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the no-pay type is created successfully,
                        it will appear in the No-Pay Types list next to the form.
                    </p>

                    <img
                        src="../image2/no-pay-type-07.png"
                        alt="New no-pay type displayed"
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
                    <span>Edit the No-Pay Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action button to edit
                        an existing no-pay type when required.
                    </p>

                    <img
                        src="../image2/no-pay-type-08.png"
                        alt="Edit an existing no-pay type"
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

// Attendance No-Pay Policy Guide
function showAttendanceNoPayPolicyGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Attendance No-Pay Policy</h2>

                <p>
                    Follow these steps to create and manage an Attendance No-Pay Policy in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Attendance No-Pay Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Payroll, open Payroll Configuration,
                        and click the Attendance No-Pay Policy tab.
                        Find the policy form.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-01.png"
                        alt="Open Attendance No-Pay Policy"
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
                    <span>Enable the Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Enabled option selected to activate
                        the Attendance No-Pay Policy.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-02.png"
                        alt="Enable Attendance No-Pay Policy"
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
                    <span>Add Worked-Percentage Ranges</span>
                </summary>

                <div class="step-details">

                    <p>
                        Add the required worked-percentage ranges for the policy.
                        You can create one range or multiple ranges depending
                        on your requirements.
                        If you create multiple ranges, make sure the
                        percentage ranges do not overlap.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-03.png"
                        alt="Add worked-percentage ranges"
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
                    <span>Enter Range Names</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for each range you create,
                        such as Present, Half Day No-Pay, or Full Day No-Pay.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-04.png"
                        alt="Enter Attendance No-Pay range names"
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
                    <span>Enter the Range Values</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter suitable values for Min Worked %, Max Worked %,
                        and No-Pay Days for each range.
                        Make sure there is a correct gap between the percentage
                        ranges and that they do not overlap.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-05.png"
                        alt="Enter percentage values and no-pay days"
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
                    <span>Remove a Range if Needed</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you do not need a range,
                        use the remove button next to that range.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-06.png"
                        alt="Remove an Attendance No-Pay range"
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
                    <span>Save the Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing all required fields correctly,
                        click the Save Policy button.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-07.png"
                        alt="Save Attendance No-Pay Policy"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to save the policy.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-08.png"
                        alt="Confirm Attendance No-Pay Policy"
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
                    <span>Confirm the New Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the policy is saved successfully,
                        it will appear next to the form.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-09.png"
                        alt="Attendance No-Pay Policy displayed"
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
                    <span>Edit or Remove the Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove the Attendance No-Pay Policy when needed.
                    </p>

                    <img
                        src="../image2/attendance-no-pay-10.png"
                        alt="Edit or remove Attendance No-Pay Policy"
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

// Special Earning Tax Guide
function showSpecialEarningTaxGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Special Earning Tax</h2>

                <p>
                    Follow these steps to create and manage Special Earning Tax groups and slabs in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Special Earning Tax Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Click the arrow icon to view more Payroll Configuration tabs,
                        then select Special Earning Tax.
                    </p>

                    <p>
                        If the page is blank, click the Add Tax Slab button
                        in the top-right corner to open the form.
                        You can create multiple tax slab groups from this section.
                    </p>

                    <img
                        src="../image2/special-earning-tax-01.png"
                        alt="Open the Special Earning Tax section"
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
                    <span>Enter the Group Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the tax group.
                        All slabs created under this group will use the same
                        group name and financial period.
                    </p>

                    <img
                        src="../image2/special-earning-tax-02.png"
                        alt="Enter the Special Earning Tax group name"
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
                    <span>Enter the Slab Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the tax slab.
                        This slab will be created under the selected tax group.
                    </p>

                    <img
                        src="../image2/special-earning-tax-03.png"
                        alt="Enter the Special Earning Tax slab name"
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
                    <span>Enter the Income Range</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter suitable values for the Income Min
                        and Income Max fields.
                    </p>

                    <img
                        src="../image2/special-earning-tax-04.png"
                        alt="Enter income minimum and maximum values"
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
                    <span>Enter the Rate and Less Amount</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable tax rate and Less Amount.
                        The system first calculates the tax using the rate,
                        then subtracts the fixed Less Amount from that result.
                    </p>

                    <img
                        src="../image2/special-earning-tax-05.png"
                        alt="Enter tax rate and less amount"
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
                    <span>Set the Fiscal Boundary</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the Boundary Start Date and Boundary End Date.
                        These dates define the financial-year period
                        when this tax group should apply.
                    </p>

                    <p>
                        Leave these fields blank if the tax group
                        should apply throughout the year.
                    </p>

                    <img
                        src="../image2/special-earning-tax-06.png"
                        alt="Set the fiscal boundary dates"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Review the available checkboxes and select
                        the options that match your requirements.
                    </p>

                    <img
                        src="../image2/special-earning-tax-07.png"
                        alt="Select Special Earning Tax options"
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
                    <span>Create the Tax Group</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Create Group button.
                    </p>

                    <img
                        src="../image2/special-earning-tax-08.png"
                        alt="Create Special Earning Tax group"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the tax group.
                    </p>

                    <img
                        src="../image2/special-earning-tax-09.png"
                        alt="Confirm Special Earning Tax group creation"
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
                    <span>Confirm the New Group and Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the group is created successfully,
                        you will see the new tax group and its first slab
                        displayed in the list.
                    </p>

                    <img
                        src="../image2/special-earning-tax-10.png"
                        alt="Special Earning Tax group and slab displayed"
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
                    <span>Add Another Slab to the Group</span>
                </summary>

                <div class="step-details">

                    <p>
                        To add another slab under the same tax group,
                        click the plus button on the group.
                    </p>

                    <img
                        src="../image2/special-earning-tax-11.png"
                        alt="Add another slab to the tax group"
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
                    <span>Complete the New Slab Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        The new slab form will appear below.
                        The group name is shown at the top,
                        and the same fiscal boundary is displayed on the form.
                    </p>

                    <p>
                        Enter suitable values in the available fields,
                        then click the Add Slab button.Make sure to maintain the 
                        correct gaps between the amounts and avoid overlapping ranges.
                    </p>

                    <img
                        src="../image2/special-earning-tax-12.png"
                        alt="Complete the new Special Earning Tax slab details"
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
                    <span>Confirm the New Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to add the new slab.
                    </p>

                    <img
                        src="../image2/special-earning-tax-13.png"
                        alt="Confirm the new Special Earning Tax slab"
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
                    <span>Confirm the Added Slab</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the slab is added successfully,
                        it will appear under the selected tax group.
                    </p>

                    <img
                        src="../image2/special-earning-tax-14.png"
                        alt="New Special Earning Tax slab displayed under the group"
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

// Overtime Configuration Guide
function showOvertimeConfigurationGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Configure Overtime Settings</h2>

                <p>
                    Follow these steps to set up the basic overtime configuration in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Overtime Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Open Payroll Configuration and click the arrow button
                        at the top to view more configuration tabs.
                        Then select Overtime Configuration and find the form.
                    </p>

                    <img
                        src="../image2/overtime-configuration-01.png"
                        alt="Open Overtime Configuration"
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
                    <span>Enter the Maximum Daily Minutes</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum number of overtime minutes
                        allowed per day.
                    </p>

                    <img
                        src="../image2/overtime-configuration-02.png"
                        alt="Enter maximum daily overtime minutes"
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
                    <span>Enter the Minutes Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the number of minutes for each overtime cycle.
                        Overtime is calculated in multiples of this time cycle.
                    </p>

                    <p>
                        In simple terms, the system calculates overtime
                        using a fixed block of time.
                    </p>

                    <img
                        src="../image2/overtime-configuration-03.png"
                        alt="Enter overtime minutes per cycle"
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
                    <span>Enter the Maximum Period Minutes</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the maximum period in minutes.
                        This is the highest total number of overtime minutes
                        an employee can have within one payroll or time period.
                    </p>

                    <img
                        src="../image2/overtime-configuration-04.png"
                        alt="Enter maximum overtime period minutes"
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
                     <span>Select the Calculation Method</span>
                </summary>

                <div class="step-details">

                        <p>
                            This is an important part of the overtime configuration.
                            Select one of the two available calculation methods.
                        </p>

                        <p>
                            The form will change depending on the calculation method
                            you select . Select the option
                             you want to learn about and click its button 
                             to view the step-by-step guide .
                        </p>

                        <p>
                            You can add only one policy in the Overtime
                             Configuration section. You cannot delete the
                              existing policy or add another one. However, 
                              you can modify the existing policy and update it.

                        </P>      

                        <img
                            src="../image2/overtime-configuration-05.png"
                            alt="Select the overtime calculation method"
                        >

                        <div class="overtime-method-buttons">

                            <button
                                class="overtime-method-button"
                                data-guide="overtime-fixed-rate"
                            >
                                Fixed Rate Method
                                <span>›</span>
                            </button>

                            <button
                                class="overtime-method-button"
                                data-guide="overtime-formula"
                            >
                                Formula Method
                                <span>›</span>
                            </button>

                        </div>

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

// Reimbursement Types Guide
function showReimbursementTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Reimbursement Type</h2>

                <p>
                    Follow these steps to create and manage reimbursement types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Reimbursement Types Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Open Payroll Configuration and click the arrow icon
                        in the top-right corner to view more configuration tabs.
                        Then select Reimbursement Types and find the form.
                    </p>

                    <img
                        src="../image2/reimbursement-type-01.png"
                        alt="Open the Reimbursement Types section"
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
                    <span>Enter the Reimbursement Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the reimbursement type.
                    </p>

                    <img
                        src="../image2/reimbursement-type-02.png"
                        alt="Enter the reimbursement type name"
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
                    <span>Enter the Maximum Limit</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable amount for the Maximum Limit.
                        This is the maximum reimbursable amount allowed
                        for this reimbursement type.
                    </p>

                    <img
                        src="../image2/reimbursement-type-03.png"
                        alt="Enter the maximum reimbursement limit"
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
                    <span>Select the Tax Option if Required</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the checkbox if income tax deduction
                        should apply to this reimbursement type.
                    </p>

                    <img
                        src="../image2/reimbursement-type-04.png"
                        alt="Select the reimbursement tax option"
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
                    <span>Save the Reimbursement Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save button.
                    </p>

                    <img
                        src="../image2/reimbursement-type-05.png"
                        alt="Save the reimbursement type"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the reimbursement type.
                    </p>

                    <img
                        src="../image2/reimbursement-type-06.png"
                        alt="Confirm reimbursement type creation"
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
                    <span>Confirm the New Reimbursement Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the reimbursement type is created successfully,
                        it will appear in the list next to the form.
                    </p>

                    <img
                        src="../image2/reimbursement-type-07.png"
                        alt="New reimbursement type displayed"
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
                    <span>Edit or Remove a Reimbursement Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove an existing reimbursement type.
                    </p>

                    <img
                        src="../image2/reimbursement-type-08.png"
                        alt="Edit or remove a reimbursement type"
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

// Special Earning Types Guide
function showSpecialEarningTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a Special Earning Type</h2>

                <p>
                    Follow these steps to create and manage Special Earning Types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Special Earning Types Section</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Open Payroll Configuration and click the arrow icon
                        at the top to view more configuration tabs.
                        Then select Special Earning Types and find the form.
                    </p>

                    <img
                        src="../image2/special-earning-type-01.png"
                        alt="Open the Special Earning Types section"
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
                    <span>Enter the Special Earning Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the Special Earning Type.
                    </p>

                    <img
                        src="../image2/special-earning-type-02.png"
                        alt="Enter the Special Earning Type name"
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
                    <span>Add a Description</span>
                </summary>

                <div class="step-details">

                    <p>
                        Add a suitable description if needed.
                        This field can be used to explain the purpose of the earning type.
                    </p>

                    <img
                        src="../image2/special-earning-type-03.png"
                        alt="Add a Special Earning Type description"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Turn the available checkboxes on or off based on your requirements.
                    </p>

                    <p>
                        If the tax option is enabled, this Special Earning Type
                        will be included in income tax calculations.
                    </p>

                    <img
                        src="../image2/special-earning-type-04.png"
                        alt="Select Special Earning Type options"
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
                    <span>Save the Special Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save button.
                    </p>

                    <img
                        src="../image2/special-earning-type-05.png"
                        alt="Save the Special Earning Type"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the Special Earning Type.
                    </p>

                    <img
                        src="../image2/special-earning-type-06.png"
                        alt="Confirm Special Earning Type creation"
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
                    <span>Confirm the New Special Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the Special Earning Type is created successfully,
                        it will appear in the list next to the form.
                    </p>

                    <img
                        src="../image2/special-earning-type-07.png"
                        alt="New Special Earning Type displayed"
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
                    <span>Edit or Remove a Special Earning Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit
                        or remove an existing Special Earning Type.
                    </p>

                    <img
                        src="../image2/special-earning-type-08.png"
                        alt="Edit or remove a Special Earning Type"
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

// Statutory Contribution Types Guide
function showStatutoryContributionTypesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Statutory Contribution Types</h2>

                <p>
                    Follow these steps to view and manage statutory contribution types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-payroll-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Statutory Contribution Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings and select Payroll.
                        Open Payroll Configuration and click the arrow icon
                        at the top to view more configuration tabs.
                        Then select Statutory Contribution Types and find the form.
                    </p>

                    <img
                        src="../image2/statutory-contribution-01.png"
                        alt="Open Statutory Contribution Types"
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
                    <span>Review the Default Contribution Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can see three statutory contribution types
                        already added by the system as default configurations.
                        This should change based on the country you select.
                    </p>

                    <img
                        src="../image2/statutory-contribution-02.png"
                        alt="Default statutory contribution types"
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
                    <span>Add a New Contribution Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to create a new statutory contribution type,
                        complete the form and create a new configuration.
                    </p>

                    <p>
                        Click the "View Steps" button below to view the full guide.
                    </p>

                    <img
                        src="../image2/statutory-contribution-03.png"
                        alt="Add a new statutory contribution type"
                    >

                    <div class="statutory-choice-buttons">

                        <button
                            class="statutory-choice-button"
                            data-guide="add-statutory-contribution"
                        >
                            View Steps
                            <span>›</span>
                        </button>

                    </div>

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
                    <span>Manage an Existing Contribution Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to edit or activate an existing
                        statutory contribution type, use the available
                        action buttons.
                    </p>

                    <p>
                        Click the "View Steps" button below to view the full guide.
                    </p>

                    <img
                        src="../image2/statutory-contribution-04.png"
                        alt="Add a new statutory contribution type"
                    >

                    <div class="statutory-choice-buttons">

                        <button
                            class="statutory-choice-button"
                            data-guide="existing-statutory-contribution"
                        >
                            View Steps
                            <span>›</span>
                        </button>

                    </div>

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

// Add New Statutory Contribution Guide
function showAddStatutoryContributionGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a New Statutory Contribution Type</h2>

                <p>
                    Follow these steps to create a new statutory contribution type in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="statutory-contribution-types">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Enter the Regulation Name or Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable regulation name or code
                        for the statutory contribution type.
                    </p>

                    <img
                        src="../image2/statutory-add-new-01.png"
                        alt="Enter statutory contribution regulation name or code"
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
                    <span>Enter the Contribution Rate</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable contribution rate for this type.
                    </p>

                    <img
                        src="../image2/statutory-add-new-02.png"
                        alt="Enter statutory contribution rate"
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
                    <span>Select the Payer Allocation</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the suitable payer allocation
                        based on your requirements.
                    </p>

                    <img
                        src="../image2/statutory-add-new-03.png"
                        alt="Select payer allocation"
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
                    <span>Enter the Registration Number</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the registration number for this contribution type.
                    </p>

                    <img
                        src="../image2/statutory-add-new-04.png"
                        alt="Enter registration number"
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
                    <span>Enter the Zone Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the relevant zone code if required.
                    </p>

                    <img
                        src="../image2/statutory-add-new-05.png"
                        alt="Enter zone code"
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
                        Turn the available options on or off
                        based on your requirements.
                    </p>

                    <img
                        src="../image2/statutory-add-new-06.png"
                        alt="Select statutory contribution options"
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
                    <span>Save the Contribution Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Save button.
                    </p>

                    <img
                        src="../image2/statutory-add-new-07.png"
                        alt="Save statutory contribution type"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to create the contribution type.
                    </p>

                    <img
                        src="../image2/statutory-add-new-08.png"
                        alt="Confirm statutory contribution type creation"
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
                    <span>Confirm the New Contribution Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the contribution type is created successfully,
                        it will appear in the Statutory Contribution Types list.
                    </p>

                    <img
                        src="../image2/statutory-add-new-09.png"
                        alt="New statutory contribution type displayed"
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
                    <span>Manage the Contribution Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons to edit,
                        activate or deactivate, or remove the contribution type.
                    </p>

                    <img
                        src="../image2/statutory-add-new-10.png"
                        alt="Manage statutory contribution type"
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


// Existing Statutory Contribution Guide
function showExistingStatutoryContributionGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Manage an Existing Statutory Contribution Type</h2>

                <p>
                    Follow these steps to edit, activate, and update existing statutory contribution types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="statutory-contribution-types">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Select the Contribution Type to Edit</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the edit icon next to the statutory contribution type
                        that you want to update.
                    </p>

                    <img
                        src="../image2/statutory-existing-01.png"
                        alt="Select a statutory contribution type to edit"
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
                    <span>Review the ETF Employer Notice</span>
                </summary>

                <div class="step-details">

                    <p>
                        When you open ETF Employer, a notice message will appear.
                    </p>

                    <p>
                        This type cannot be deleted or deactivated because
                        it is defined by the system.
                    </p>

                    <img
                        src="../image2/statutory-existing-02.png"
                        alt="ETF Employer system notice"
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
                    <span>Review the Locked Scheme and Component</span>
                </summary>

                <div class="step-details">

                    <p>
                        In this section, the Scheme and Component fields
                        cannot be changed.
                    </p>

                    <img
                        src="../image2/statutory-existing-03.png"
                        alt="Locked scheme and component fields"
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
                    <span>Update the Regulation Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can change the Regulation Name.
                        Enter a suitable name for this contribution type.
                    </p>

                    <img
                        src="../image2/statutory-existing-04.png"
                        alt="Update the regulation name"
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
                    <span>Enter the Contribution Rate</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable value for the Contribution Rate.
                        The system provides a default value of 3.
                    </p>

                    <img
                        src="../image2/statutory-existing-05.png"
                        alt="Enter the contribution rate"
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
                    <span>Select the Payer Allocation Liability</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the suitable Payer Allocation Liability type
                        based on your requirements.
                    </p>

                    <img
                        src="../image2/statutory-existing-06.png"
                        alt="Select payer allocation liability type"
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
                    <span>Enter the Registration Number</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the relevant registration number
                        for this contribution type.
                    </p>

                    <img
                        src="../image2/statutory-existing-07.png"
                        alt="Enter the registration number"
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
                    <span>Enter the Zone Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the relevant Zone Code.
                    </p>

                    <img
                        src="../image2/statutory-existing-08.png"
                        alt="Enter the zone code"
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
                    <span>Enter the ETF Record Codes</span>
                </summary>

                <div class="step-details">

                    <p>
                        Scroll down and enter values for the Detail Record Code
                        and Header Record Code fields.
                    </p>

                    <p>
                        The ETF TXT file uses two-letter starting codes
                        to identify different types of information.
                        The default codes are DI and HI.
                    </p>

                    <img
                        src="../image2/statutory-existing-09.png"
                        alt="Enter ETF detail and header record codes"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Turn the available options on or off
                        based on your requirements.
                    </p>

                    <p>
                        Keep the Active option enabled so that
                        this contribution type remains active.
                    </p>

                    <img
                        src="../image2/statutory-existing-10.png"
                        alt="Select statutory contribution options"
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
                    <span>Update the Ruleset</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Update Ruleset button.
                    </p>

                    <img
                        src="../image2/statutory-existing-11.png"
                        alt="Update the statutory contribution ruleset"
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
                    <span>Confirm the Update</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click Confirm to update the contribution type.
                    </p>

                    <img
                        src="../image2/statutory-existing-12.png"
                        alt="Confirm statutory contribution update"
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
                    <span>Confirm the ETF Type Update</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the update is completed successfully,
                        the existing ETF type will be updated and active.
                    </p>

                    <img
                        src="../image2/statutory-existing-13.png"
                        alt="ETF statutory contribution successfully updated"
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
                    <span>Update the EPF Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        The EPF types can be updated using the same process
                        used for the ETF form above.
                    </p>

                    <p>
                        The two EPF records are linked.
                        Shared details such as the active status,
                        registration number, and zone code are connected.
                        Updating these shared details in one EPF record
                        also updates the other linked EPF record.
                    </p>

                    <p>
                        Complete the required fields and update the EPF types
                        using the same process as the previous steps.
                        Make sure the Active option remains enabled.
                    </p>

                    <img
                        src="../image2/statutory-existing-14.png"
                        alt="Update linked EPF statutory contribution types"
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


            <!-- Step 15 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">15</span>
                    <span>Confirm the Active Contribution Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the updates,
                        you can confirm that the statutory contribution
                        types are successfully updated and active.
                    </p>

                    <img
                        src="../image2/statutory-existing-15.png"
                        alt="Statutory contribution types successfully active"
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

// Overtime Fixed Rate Guide
function showOvertimeFixedRateGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Overtime - Fixed Rate Method</h2>

                <p>
                    Follow these steps to configure overtime using the Fixed Rate method.
                </p>
            </div>

            <button class="back-button" data-guide="overtime-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Select the Fixed Rate Method</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Calculation Method field, select the
                        <strong>Fixed Rate</strong> option.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-01.png"
                        alt="Select the Fixed Rate method"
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
                    <span>Enter the Rate Per Cycle</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable value in the
                        <strong>Rate Per Cycle</strong> field.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-02.png"
                        alt="Enter the rate per cycle"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Turn the available options on or off
                        depending on your requirements.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-03.png"
                        alt="Select the required options"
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
                    <span>Save the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the <strong>Save</strong> button.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-04.png"
                        alt="Save the overtime fixed rate configuration"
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
                    <span>Confirm the Action</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click <strong>Confirm</strong> to continue.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-05.png"
                        alt="Confirm the overtime fixed rate configuration"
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
                    <span>Check the New Overtime Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the configuration is saved successfully,
                        the new overtime policy will appear next to the form.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-06.png"
                        alt="New overtime policy appears in the list"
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
                    <span>Edit or Update the Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can edit and update the overtime policy
                        using the pencil icon.
                    </p>

                    <img
                        src="../image2/overtime-fixed-rate-07.png"
                        alt="Edit or update the overtime policy"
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


// Overtime Formula Guide
function showOvertimeFormulaGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>Overtime - Formula Method</h2>

                <p>
                    Follow these steps to configure overtime using the Formula method.
                </p>
            </div>

            <button class="back-button" data-guide="overtime-configuration">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Select the Formula Method</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Calculation Method field, select
                        <strong>Formula</strong>.
                        The form will change and show the formula configuration fields.
                    </p>

                    <img
                        src="../image2/overtime-formula-01.png"
                        alt="Select the Formula calculation method"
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
                    <span>Build the Rate Formula</span>
                </summary>

                <div class="step-details">

                    <p>
                        Create a suitable rate formula based on your requirements.
                    </p>

                    <p>
                        Use the operator buttons highlighted in orange
                        and select the required earnings or deductions
                        to build the calculation.
                    </p>

                    <img
                        src="../image2/overtime-formula-02.png"
                        alt="Build the overtime rate formula"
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
                    <span>Complete the Formula</span>
                </summary>

                <div class="step-details">

                    <p>
                        Build the required calculation formula.
                        The system will use this formula to calculate
                        the overtime amount for each cycle automatically.
                    </p>

                    <img
                        src="../image2/overtime-formula-03.png"
                        alt="Complete the overtime formula"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Turn the available checkboxes on or off
                        depending on your requirements.
                    </p>

                    <img
                        src="../image2/overtime-formula-04.png"
                        alt="Select overtime formula options"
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
                    <span>Update the Configuration</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the <strong>Update Configuration</strong> button
                        after completing the required fields.
                    </p>

                    <p>
                        Only one overtime policy can be created.
                        Because a policy already exists, the button changes
                        from Save Configuration to Update Configuration.
                    </p>

                    <img
                        src="../image2/overtime-formula-05.png"
                        alt="Update the overtime formula configuration"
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
                    <span>Confirm the Update</span>
                </summary>

                <div class="step-details">

                    <p>
                        A confirmation message will appear.
                        Click <strong>Confirm</strong> to update the policy.
                    </p>

                    <img
                        src="../image2/overtime-formula-06.png"
                        alt="Confirm the overtime formula update"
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
                    <span>Confirm the Updated Overtime Policy</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the update is completed successfully,
                        the updated overtime policy will appear next to the form.
                    </p>

                    <img
                        src="../image2/overtime-formula-07.png"
                        alt="Updated overtime policy displayed"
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