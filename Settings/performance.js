// Performance Score Levels Guide
function showPerformanceScoreLevelsGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Manage Score Levels</h2>

                <p>
                    Follow these steps to view and manage performance score levels in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-performance">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Score Levels</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Performance,
                        and click the Score Levels tab.
                    </p>

                    <img
                        src="../image2/performance-score-level-01.png"
                        alt="Open Performance Score Levels"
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
                    <span>View the Default Score Levels</span>
                </summary>

                <div class="step-details">

                    <p>
                        The system provides default score levels
                        with a score spectrum and five score bands.
                    </p>

                    <p>
                        Each score band has its own color
                        and score range.
                    </p>

                    <p>
                        Final performance scores are mapped
                        into these score bands.
                    </p>

                    <img
                        src="../image2/performance-score-level-02.png"
                        alt="View default performance score levels"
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
                    <span>Add a New Score Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to create a new score level,
                        click the Add Score Level button.
                    </p>

                    <img
                        src="../image2/performance-score-level-03.png"
                        alt="Add new performance score level"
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

// Performance Template Guide
function showCreatePerformanceTemplateGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Create a Performance Template</h2>

                <p>
                    Follow these steps to create a performance template in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-performance">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Performance Templates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Performance,
                        and click the Templates tab.
                    </p>

                    <p>
                        A template keeps the evaluation criteria,
                        goal structure, and evaluator settings together,
                        so you do not need to create them again each time.
                    </p>

                    <p>
                        Performance templates are used when creating
                        Performance Cycles. Before creating a cycle,
                        you should first create a template here.
                    </p>

                    <img
                        src="../image2/performance-template-01.png"
                        alt="Open Performance Templates"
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
                        Click the New Template button.
                        The template creation form will open.
                    </p>

                    <img
                        src="../image2/performance-template-02.png"
                        alt="Create new performance template"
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
                    <span>Review the Template Sections</span>
                </summary>

                <div class="step-details">

                    <p>
                        At the top, you can see summary cards for
                        Criteria Weight, Evaluator Weight,
                        Criteria, and Evaluators.
                    </p>

                    <p>
                        The template contains three sections:
                        Overview, Criteria & Goals, and Evaluators.
                    </p>

                    <p>
                        Start with Overview. After completing it,
                        continue to the next section.
                    </p>

                    <img
                        src="../image2/performance-template-03.png"
                        alt="Performance template sections"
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
                    <span>Complete the Overview Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable Template Name
                        and select Employee as the Target Type.
                        The system selects Employee by default
                        because Performance Cycles are created for employees.
                    </p>

                    <p>
                        Enter a suitable description explaining
                        when this template should be used.
                    </p>

                    <p>
                        Keep the Active option turned on.
                    </p>

                    <p>
                        Do not click the Create Template button yet.
                        First, complete the Criteria & Goals
                        and Evaluators sections.
                    </p>

                    <img
                        src="../image2/performance-template-04.png"
                        alt="Complete performance template overview details"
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
                    <span>Open Criteria & Goals</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Criteria & Goals tab.
                    </p>

                    <p>
                        Criteria weights across the template
                        must total exactly 100%.
                    </p>

                    <p>
                        Plan the weight of each criterion
                        so the total does not exceed 100%.
                    </p>

                    <img
                        src="../image2/performance-template-05.png"
                        alt="Open Criteria and Goals"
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
                    <span>Create a Criterion</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Create Criterion button
                        to add a new criterion.
                        The Criterion form will open.
                    </p>

                    <p>
                        You can also see the Goals section
                        at the bottom of the criterion.
                    </p>

                    <p>
                        Goals are optional and are created
                        under a criterion.
                    </p>

                    <img
                        src="../image2/performance-template-06.png"
                        alt="Create performance criterion"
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
                    <span>Complete the Criterion Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable name for the criterion
                        and select a suitable Criterion Type
                        from the available options.
                    </p>

                    <ul class="criterion-type-list">

                        <li>
                            <strong>Goal</strong> –
                            A target the employee should achieve.
                        </li>

                        <li>
                            <strong>Competency</strong> –
                            A skill or ability the employee should have.
                        </li>

                        <li>
                            <strong>KPI</strong> –
                            A measurable result used to check performance.
                        </li>

                    </ul>

                    <p>
                        Enter a suitable description
                        for the criterion.
                    </p>

                    <img
                        src="../image2/performance-template-07.png"
                        alt="Complete performance criterion details"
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
                    <span>Set the Criterion Weight and Score</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter a suitable weight for the criterion.
                    </p>

                    <p>
                        All criteria together must total 100%.
                        For example, if one criterion has a weight of 50%,
                        you can create another criterion with the remaining 50%.
                    </p>

                    <p>
                        Also enter a suitable Display Order
                        and Maximum Score for the criterion.
                    </p>

                    <img
                        src="../image2/performance-template-08.png"
                        alt="Set criterion weight display order and maximum score"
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
                    <span>Add a Goal</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to add a goal under this criterion,
                        click the Create Goal button.
                        The Goal form will open.
                    </p>

                    <p>
                        Goals are created under a criterion
                        and are optional.
                        The total weight of goals under a criterion
                        must not exceed 100%.
                    </p>

                    <p>
                        The Goal form follows a similar structure
                        up to the Duration Days field.
                        Complete these fields with suitable values.
                    </p>

                    <p>
                        Duration Days means how long the goal is valid.
                    </p>

                    <img
                        src="../image2/performance-template-09.png"
                        alt="Create performance goal"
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
                    <span>Add a Goal Document</span>
                </summary>

                <div class="step-details">

                    <p>
                        If required, you can upload an external file
                        for the goal using the Documents section.
                    </p>

                    <p>
                        After completing the Criteria & Goals section,
                        move to the Evaluators section.
                    </p>

                    <img
                        src="../image2/performance-template-10.png"
                        alt="Upload performance goal document"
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
                    <span>Open Evaluators</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Evaluators tab.
                    </p>

                    <p>
                        Evaluator weights must total exactly 100%.
                    </p>

                    <p>
                        Evaluator stage numbers must be consecutive
                        without skipping a stage number.
                    </p>

                    <img
                        src="../image2/performance-template-11.png"
                        alt="Open Performance Evaluators"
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
                    <span>Create an Evaluator</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the Create Evaluator button
                        to open the Evaluator form.
                    </p>

                    <img
                        src="../image2/performance-template-12.png"
                        alt="Create performance evaluator"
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
                    <span>Select the Evaluator Scope</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable Evaluator Scope.
                    </p>

                    <p>
                        If you select Approval Level,
                        the form will show an additional option.
                    </p>

                    <img
                        src="../image2/performance-template-13.png"
                        alt="Select evaluator scope"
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
                    <span>Select an Approval Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        When Approval Level is selected,
                        an additional field appears
                        where you can select an existing Approval Level.
                    </p>

                    <p>
                        Approval Levels created in the Approval Levels section
                        are automatically available here.
                    </p>

                    <p>
                        If you have not created an Approval Level,
                        you can view the guide below.
                    </p>

                    <div class="approval-guide-button-area">
                        <button
                            class="expense-type-link"
                            data-guide="add-approval-level"
                        >
                            View Approval Level Steps
                            <span>›</span>
                        </button>

                    </div>


                    <p>
                        The evaluator must be at a higher level
                        than the employee being evaluated.
                        Equal or lower levels are rejected
                        when the template is applied.
                    </p>

                    <img
                        src="../image2/performance-template-14.png"
                        alt="Select evaluator approval level"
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
                    <span>Select the Required Options</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the required checkbox options
                        based on your evaluator requirements.
                    </p>

                    <ul class="criterion-type-list">

                        <li>
                            <strong>Required</strong> –
                            This evaluator must complete the evaluation.
                        </li>

                        <li>
                            <strong>Anonymous</strong> –
                            Hides this evaluator's identity in review displays.
                        </li>

                    </ul>

                    <img
                        src="../image2/performance-template-15.png"
                        alt="Select evaluator options"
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
                    <span>Complete the Evaluator Details</span>
                </summary>

                <div class="step-details">

                    <p>
                        Complete the remaining evaluator fields
                        with suitable values.
                    </p>

                    <p>
                        The number of evaluators depends on
                        how you divide the evaluator weight.
                    </p>

                    <p>
                        Plan the weights carefully and create
                        the required evaluators so their total
                        weight equals 100%.
                    </p>

                    <img
                        src="../image2/performance-template-16.png"
                        alt="Complete performance evaluator details"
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
                    <span>Create the Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the Overview,
                        Criteria & Goals, and Evaluators sections,
                        click the Create Template button.
                    </p>

                    <img
                        src="../image2/performance-template-17.png"
                        alt="Create performance template"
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
                    <span>View and Manage the Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        After the template is created successfully,
                        it will appear in the Templates list.
                    </p>

                    <p>
                        Click View to see the template details.
                    </p>

                    <p>
                        You can also use the available action buttons
                        to edit or deactivate the template.
                    </p>

                    <img
                        src="../image2/performance-template-18.png"
                        alt="View and manage performance template"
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

// Performance Letter Template Guide
function showPerformanceLetterTemplatesGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Create a Letter Template</h2>

                <p>
                    Follow these steps to create and manage
                    a performance letter template in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-performance">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Letter Templates</span>
                </summary>

                <div class="step-details">

                    <p>
                        Go to Settings, select Performance,
                        and click the Letter Templates tab.
                    </p>

                    <img
                        src="../image2/performance-letter-template-01.png"
                        alt="Open Performance Letter Templates"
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
                    <span>Select How to Create the Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        There are two options for adding a letter template.
                    </p>

                    <p>
                        If you already have an existing template,
                        click the Upload Template button.
                    </p>

                    <p>
                        If you want to create a new template in VAura,
                        click the Create Template button.
                    </p>

                    <p>
                        In this guide, we will create a new template
                        using the Create Template option.
                    </p>

                    <img
                        src="../image2/performance-letter-template-02.png"
                        alt="Select letter template creation method"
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
                    <span>Open the New Template Form</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Create Template,
                        the New Template form will open.
                    </p>

                    <p>
                        Complete the required fields
                        to create your letter template.
                    </p>

                    <p>
                        Enter a suitable name for the letter template.
                    </p>

                    <img
                        src="../image2/performance-letter-template-03.png"
                        alt="Open new performance letter template form"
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
                        Enter a suitable description
                        explaining when the letter template should be used.
                    </p>

                    <img
                        src="../image2/performance-letter-template-04.png"
                        alt="Enter letter template description"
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
                    <span>Select a Layout</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select a suitable layout for the letter template.
                    </p>

                    <ul class="criterion-type-list">

                        <li>
                            <strong>Annual Review Layout</strong> –
                            A more detailed performance review format.
                            It includes a letterhead, summary, criteria,
                            goals, reviews, evaluator table, and signatures.
                        </li>

                        <li>
                            <strong>Simple Letter</strong> –
                            A basic letter format.
                            It includes a letterhead, greeting,
                            one main paragraph, and a signature area.
                        </li>

                    </ul>

                    <img
                        src="../image2/performance-letter-template-05.png"
                        alt="Select performance letter template layout"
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
                    <span>Keep the Template Active</span>
                </summary>

                <div class="step-details">

                    <p>
                        Keep the Active option turned on
                        so the template can be used.
                    </p>

                    <img
                        src="../image2/performance-letter-template-06.png"
                        alt="Keep performance letter template active"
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
                    <span>Create and Open the Editor</span>
                </summary>

                <div class="step-details">

                    <p>
                        After completing the required fields,
                        click the Create & Open Editor button.
                    </p>

                    <img
                        src="../image2/performance-letter-template-07.png"
                        alt="Create and open performance letter template editor"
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
                    <span>Edit and Save the Letter Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        The Letter Template Editor will open.
                    </p>

                    <p>
                        The system provides a starting layout
                        based on the option you selected.
                    </p>

                    <p>
                        Use the available editing functions
                        to change and redesign the letter template
                        based on your requirements.
                    </p>

                    <p>
                        After completing your changes,
                        click the Save Template button
                        in the top-right corner of the page.
                    </p>

                    <img
                        src="../image2/performance-letter-template-08.png"
                        alt="Edit and save performance letter template"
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
                    <span>Confirm the Template is Saved</span>
                </summary>

                <div class="step-details">

                    <p>
                        After saving the template,
                        a success message will appear
                        at the top of the page.
                    </p>

                    <img
                        src="../image2/performance-letter-template-09.png"
                        alt="Performance letter template saved successfully"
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
                    <span>View and Manage the Letter Template</span>
                </summary>

                <div class="step-details">

                    <p>
                        After returning from the editor,
                        the new letter template will appear
                        in the Letter Templates list.
                    </p>

                    <p>
                        You can also see a short summary
                        of the template details.
                    </p>

                    <p>
                        Use the available action buttons
                        to preview, edit, duplicate,
                        deactivate, or remove the template.
                    </p>

                    <img
                        src="../image2/performance-letter-template-10.png"
                        alt="View and manage performance letter template"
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