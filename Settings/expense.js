// Expense Category Guide
function showAddExpenseCategoryGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Expense Category</h2>

                <p>
                    Follow these steps to create and manage expense categories in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Expense Categories</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Expense Categories tab.
                        Find the category form.
                    </p>

                    <img
                        src="../image2/expense-category-01.png"
                        alt="Open Expense Categories"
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
                    <span>Enter the Category Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the expense category.
                    </p>

                    <img
                        src="../image2/expense-category-02.png"
                        alt="Enter expense category name"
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
                        Enter a suitable description for the expense category.
                    </p>

                    <img
                        src="../image2/expense-category-03.png"
                        alt="Enter expense category description"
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
                    <span>Keep the Category Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active checkbox selected
                        to make the expense category available for use.
                    </p>

                    <img
                        src="../image2/expense-category-04.png"
                        alt="Keep expense category active"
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
                    <span>Add the Expense Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add button to create the expense category.
                    </p>

                    <img
                        src="../image2/expense-category-05.png"
                        alt="Add expense category"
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
                    <span>Confirm the New Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the category is created successfully,
                        it will appear in the list next to the form.
                    </p>

                    <img
                        src="../image2/expense-category-06.png"
                        alt="New expense category displayed"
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
                    <span>Edit or Remove a Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons
                        to edit or remove an existing expense category.
                    </p>

                    <img
                        src="../image2/expense-category-07.png"
                        alt="Edit or remove expense category"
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
                    <span>Filter Categories by Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the status buttons to view categories
                        separately based on their current status.
                    </p>

                    <img
                        src="../image2/expense-category-08.png"
                        alt="Filter expense categories by status"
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

// Expense Assignment Category Guide
function showAddExpenseAssignmentCategoryGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Expense Assignment Category</h2>

                <p>
                    Follow these steps to create and manage expense assignment categories in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Expense Assignment Categories</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Expense Assignment Categories tab.
                        Find the category form.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-01.png"
                        alt="Open Expense Assignment Categories"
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
                    <span>Enter the Category Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the expense assignment category.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-02.png"
                        alt="Enter expense assignment category name"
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
                        Enter a suitable description for the category.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-03.png"
                        alt="Add expense assignment category description"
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
                    <span>Keep the Category Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active checkbox selected
                        so the category remains available for use.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-04.png"
                        alt="Keep expense assignment category active"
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
                    <span>Add the Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add button.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-05.png"
                        alt="Add expense assignment category"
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
                    <span>Confirm the New Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the category is created successfully,
                        it will appear in the list next to the form.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-06.png"
                        alt="New expense assignment category displayed"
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
                    <span>Edit or Remove a Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons
                        to edit or remove an existing expense assignment category.
                    </p>

                    <img
                        src="../image2/expense-assignment-category-07.png"
                        alt="Edit or remove expense assignment category"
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

// Expense Type Guide
function showAddExpenseTypeGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add an Expense Type</h2>

                <p>
                    Follow these steps to create and manage expense types in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Expense Types</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Expense Types tab.
                        Find the Expense Type form.
                    </p>

                    <img
                        src="../image2/expense-type-01.png"
                        alt="Open Expense Types"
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
                    <span>Enter the Expense Type Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the expense type.
                    </p>

                    <img
                        src="../image2/expense-type-02.png"
                        alt="Enter expense type name"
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
                        Enter a suitable description that matches
                        the purpose of the expense type.
                    </p>

                    <img
                        src="../image2/expense-type-03.png"
                        alt="Add expense type description"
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
                    <span>Select the Scope</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable Scope option.
                    </p>

                    <p>
                        When you select the Company option,
                        two additional sections will appear in the form.
                    </p>

                    <p>
                        Step 5 is only applicable if you select "Company" as the scope.
                         All other steps remain the same when
                         creating a type with "Employee" as the scope.
                    </P>

                    <img
                        src="../image2/expense-type-04.png"
                        alt="Select expense type scope"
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
                    <span>Select the Nature</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the suitable Nature option.
                    </p>

                    <p>
                        Nature describes what kind of money movement
                        the expense item represents.
                    </p>

                    <img
                        src="../image2/expense-type-05.png"
                        alt="Select expense type nature"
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
                    <span>Select the Expense Category</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable expense category.
                    </p>

                    <p>
                        Categories created in the Expense Categories section
                        are automatically available here for selection.
                    </p>

                    <img
                        src="../image2/expense-type-06.png"
                        alt="Select expense category"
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
                    <span>Select the Calculation Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable Calculation Type
                        from the available options.
                    </p>

                    <p>
                        If you select Formula,
                        the form will change and show additional
                        formula configuration fields.
                    </p>

                    <p>
                        If you select Fixed Amount,
                        the amount can be assigned through Expense Management.
                    </p>

                    <img
                        src="../image2/expense-type-07.png"
                        alt="Select expense calculation type"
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
                    <span>Create the Calculation Formula</span>
                </summary>

                <div class="step-details">

                    <p>
                        If Formula is selected,
                        create a calculation formula based on your requirements.
                    </p>

                    <p>
                        The formula can reuse existing company
                        or employee expense amounts as part of the calculation.
                    </p>

                    <img
                        src="../image2/expense-type-08.png"
                        alt="Create expense calculation formula"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option enabled.
                    </p>

                    <p>
                        Turn the other available options on or off
                        depending on your requirements.
                    </p>

                    <img
                        src="../image2/expense-type-09.png"
                        alt="Select expense type options"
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
                    <span>Add the Expense Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add Type button.
                    </p>

                    <img
                        src="../image2/expense-type-10.png"
                        alt="Add expense type"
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
                    <span>Confirm the New Expense Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the expense type is created successfully,
                        it will appear in the Expense Types list.
                    </p>

                    <img
                        src="../image2/expense-type-11.png"
                        alt="New expense type displayed"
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
                    <span>Edit or Remove an Expense Type</span>
                </summary>

                <div class="step-details">

                    <p>
                        Use the available action buttons
                        to edit or remove an existing expense type.
                    </p>

                    <img
                        src="../image2/expense-type-12.png"
                        alt="Edit or remove expense type"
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

// Expense Currency Guide
function showAddExpenseCurrencyGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add and Manage Expense Currencies</h2>

                <p>
                    Follow these steps to manage existing currencies
                    and add a new expense currency in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Expense Currencies</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Expense Currencies tab.
                        Find the currency section.
                    </p>

                    <img
                        src="../image2/expense-currency-01.png"
                        alt="Open Expense Currencies"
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
                    <span>View the Default Currencies</span>
                </summary>

                <div class="step-details">

                    <p>
                        The system provides two currencies by default.
                        One of them may be inactive.
                    </p>

                    <p>
                        You can use the default currencies,
                        or use the available action buttons
                        to edit or activate them.
                    </p>

                    <img
                        src="../image2/expense-currency-02.png"
                        alt="View default expense currencies"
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
                    <span>Edit a Default Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Edit button to open the currency form.
                    </p>

                    <p>
                        Some fields cannot be changed
                        because they are provided by the system by default.
                    </p>

                    <img
                        src="../image2/expense-currency-03.png"
                        alt="Edit default expense currency"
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
                    <span>Update the Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        After making the required changes,
                        click the Update Currency button.
                    </p>

                    <img
                        src="../image2/expense-currency-04.png"
                        alt="Update expense currency"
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
                    <span>Activate an Inactive Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        An inactive currency uses the same form.
                    </p>

                    <p>
                        If you want to activate it,
                        turn on the Active option.
                    </p>

                    <img
                        src="../image2/expense-currency-05.png"
                        alt="Activate inactive expense currency"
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
                    <span>Update the Active Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After turning on the Active option,
                        click the Update Currency button.
                    </p>

                    <img
                        src="../image2/expense-currency-06.png"
                        alt="Update active currency status"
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
                    <span>Confirm the Currency is Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        After the update,
                        you can see that the currency is successfully active.
                    </p>

                    <img
                        src="../image2/expense-currency-07.png"
                        alt="Currency successfully activated"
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
                    <span>Enter the New Currency Code</span>
                </summary>

                <div class="step-details">

                    <p>
                        To add a new currency,
                        enter a suitable currency code.
                    </p>

                    <img
                        src="../image2/expense-currency-08.png"
                        alt="Enter new expense currency code"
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
                    <span>Enter the Currency Symbol</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the symbol that matches the currency.
                    </p>

                    <img
                        src="../image2/expense-currency-09.png"
                        alt="Enter expense currency symbol"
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
                    <span>Enter the Currency Name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the name of the currency.
                    </p>

                    <img
                        src="../image2/expense-currency-10.png"
                        alt="Enter expense currency name"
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
                    <span>Enter Decimal Places</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable value for Decimal Places.
                    </p>

                    <p>
                        The system provides 2 as the default value.
                    </p>

                    <img
                        src="../image2/expense-currency-11.png"
                        alt="Enter currency decimal places"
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
                    <span>Enter the Current Rate to Base</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the Current Rate to Base
                        that matches the currency.
                    </p>

                    <img
                        src="../image2/expense-currency-12.png"
                        alt="Enter current rate to base"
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
                    <span>Select the Rate Date</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the Rate Date.
                    </p>

                    <p>
                        You can click the calendar icon
                        and select a date.
                        The selected date will automatically appear in the field.
                    </p>

                    <p>
                        The system uses the current date by default.
                        Keep the current date when creating the currency.
                    </p>

                    <img
                        src="../image2/expense-currency-13.png"
                        alt="Select expense currency rate date"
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
                    <span>Select the Rate Source</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the suitable Rate Source
                        from the available options.
                    </p>

                    <img
                        src="../image2/expense-currency-14.png"
                        alt="Select expense currency rate source"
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
                    <span>Keep the Currency Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option turned on
                        to make the new currency available for use.
                    </p>

                    <img
                        src="../image2/expense-currency-15.png"
                        alt="Keep new expense currency active"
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
                    <span>Add the Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Add Currency button.
                    </p>

                    <img
                        src="../image2/expense-currency-16.png"
                        alt="Add new expense currency"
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
                    <span>Confirm the New Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        If the currency is created successfully,
                        it will appear in the currency list.
                    </p>

                    <img
                        src="../image2/expense-currency-17.png"
                        alt="New expense currency successfully added"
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


            <!-- Step 18 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">18</span>
                    <span>Assign the Base Currency</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can assign a currency as the Base Currency
                        using the available action button.
                    </p>

                    <p>
                        By default, the system assigns LKR
                        as the Base Currency.
                    </p>

                    <img
                        src="../image2/expense-currency-18.png"
                        alt="Assign expense base currency"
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

// Expense Overview Columns Guide
function showManageExpenseOverviewColumnsGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Manage Overview Columns</h2>

                <p>
                    Follow these steps to arrange expense type columns
                    in the Expense Run overview.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Overview Columns</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Overview Columns tab.
                    </p>

                    <p>
                        This section allows you to arrange
                        expense type columns from left to right
                        in the Expense Run overview.
                    </p>

                    <img
                        src="../image2/expense-overview-columns-01.png"
                        alt="Open Expense Overview Columns"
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
                    <span>Create Employee Expense Types First</span>
                </summary>

                <div class="step-details">

                    <p>
                        To arrange Overview Columns,
                        you must already have expense types
                        created with Employee as the scope.
                    </p>

                    <p>
                        Company expense types do not appear here.
                    </p>

                    <p>
                        If you have not created an Employee expense type yet,
                        you can view the Expense Type guide below.
                    </p>

                    <button
                        class="expense-type-link"
                        data-guide="add-expense-type"
                    >
                        View Expense Type
                        <span>›</span>
                    </button>

                    <img
                        src="../image2/expense-overview-columns-02.png"
                        alt="Employee expense types required for overview columns"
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
                    <span>Rearrange the Overview Columns</span>
                </summary>

                <div class="step-details">

                    <p>
                        Drag the rows or use the arrow buttons
                        to rearrange the expense type columns.
                    </p>

                    <p>
                        Each expense type can contain smaller columns
                        for different currencies.
                    </p>

                    <p>
                        These currency columns stay together
                        under their related expense type.
                    </p>

                    <img
                        src="../image2/expense-overview-columns-03.png"
                        alt="Rearrange expense overview columns"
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
                    <span>Save the Column Order</span>
                </summary>

                <div class="step-details">

                    <p>
                        After arranging the columns,
                        click the Save Order button
                        to save your changes.
                    </p>

                    <img
                        src="../image2/expense-overview-columns-04.png"
                        alt="Save expense overview column order"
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

// Expense Excel Template Guide
function showCreateExpenseExcelTemplateGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Create an Excel Template</h2>

                <p>
                    Follow these steps to create your own Excel template in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-expenses">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Excel Templates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Expense,
                        and click the Excel Templates tab.
                    </p>

                    <img
                        src="../image2/expense-excel-template-01.png"
                        alt="Open Expense Excel Templates"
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
                    <span>Create a New Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Create Template button
                        to start creating your own Excel template.
                    </p>

                    <img
                        src="../image2/expense-excel-template-02.png"
                        alt="Create new expense Excel template"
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
                    <span>Design and Save the Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        The Excel Template Editor will open.
                    </p>

                    <p>
                        Use the available buttons and functions
                        to design the template based on your requirements.
                    </p>

                    <p>
                        After completing the template,
                        click the Save button.
                    </p>

                    <img
                        src="../image2/expense-excel-template-03.png"
                        alt="Design and save expense Excel template"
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

