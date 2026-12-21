// Display the Add Department guide
function showAddDepartmentGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Add a New Department</h2>
                <p>Follow these steps to create a new department in VAura.</p>
            </div>

            <button class="back-button" data-guide="back-to-departments">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Go to Settings → Departments</span>
                </summary>

                <div class="step-details">

                    <p>
                        Open Settings and select the Departments tab.
                    </p>

                    <img
                        src="../../images/department-list-before-2.png"
                        alt="VAura department list"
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
                    <span>Click the + Add Dept button</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the + Add Dept button to open the new department form.
                    </p>

                    <img
                        src="../../images/add-department-form-2.png"
                        alt="New Department form"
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
                    <span>Enter the department name</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter the name of the new department in the Department Name field.
                    </p>

                    <img
                        src="../../images/add-department-form-3.png"
                        alt="Department name field"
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
                    <span>Click + Add Department</span>
                </summary>

                <div class="step-details">

                    <p>
                        Click the + Add Department button to create the department.
                    </p>

                    <img
                        src="../../images/add-department-form-4.png"
                        alt="Add Department button"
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
                    <span>Check the success message</span>
                </summary>

                <div class="step-details">

                    <p>
                        Check the message at the top to confirm that the
                        department was created successfully.
                    </p>

                    <img
                        src="../../images/department-success.png"
                        alt="Department created successfully message"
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
                    <span>Confirm the new department appears in the list</span>
                </summary>

                <div class="step-details">

                    <p>
                        Check the department list and confirm that your
                        new department appears there.
                    </p>

                    <img
                        src="../../images/department-list-after-2.png"
                        alt="Department list showing the new department"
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
            <details class="guide-step rename-step">

                <summary>
                    <span class="step-number">7</span>
                    <span>How to Rename a Department</span>
                </summary>

                <div class="step-details">

                    <p>
                        To rename an existing department, follow these steps:
                    </p>

                    <ol>
                        <li>Click the pencil (edit) icon next to the department.</li>
                        <li>Change the department name in the Edit Department form.</li>
                        <li>Click Update Department to save the changes.</li>
                    </ol>

                    <img
                        src="../../images/edit-department-form-2.png"
                        alt="Edit Department form"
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


            <!-- Video Tutorial -->
            <div class="video-tutorial">

                <h3>Video Tutorial</h3>

                <p>
                    Watch this video to see how to add and edit a department.
                </p>

                <video controls preload="metadata" playsinline>

                    <source
                        src="../videos/department-tutorial-2.mp4"
                        type="video/mp4"
                    >

                    Your browser does not support video playback.

                </video>

            </div>


        </section>
    `;
}

// Display the Create Teams guide
function showCreateTeamsGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>
                <h2>How to Create Teams</h2>

                <p>
                    Follow these steps to create Global Teams,
                    Department Teams, and Sub-Teams in VAura.
                </p>
            </div>

            <button class="back-button" data-guide="back-to-departments">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Global Team and Department Team Sections -->
            <div class="team-guide-layout">


                <!-- Global Team Section -->
                <div class="team-guide-section">

                    <div class="team-section-title">

                        <span class="team-section-number">1</span>

                        <h3>Global Team</h3>

                    </div>


                    <!-- Global Team Step 1 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">1</span>
                            <span>Create a Global Team</span>
                        </summary>

                        <div class="step-details">

                            <p>
                                Select the Global Team option,
                                enter the Main Team name,
                                and click Add Global Team.
                            </p>

                            <img
                                src="../../images/create-team-01.png"
                                alt="Creating a Global Team"
                            >

                        </div>

                    </details>

                </div>



                <!-- Department Team Section -->
                <div class="team-guide-section">

                    <div class="team-section-title">

                        <span class="team-section-number">2</span>

                        <h3>Create a Department-Based Team</h3>

                    </div>


                    <!-- Department Team Step 1 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">1</span>
                            <span>Select a Department</span>
                        </summary>

                        <div class="step-details">

                            <p>
                                First, select the required department.
                            </p>

                            <img
                                src="../../images/create-team-02.png"
                                alt="Selecting a department"
                            >

                        </div>

                    </details>


                    <!-- Department Team Step 2 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">2</span>
                            <span>Enter the Main Team Name</span>
                        </summary>

                        <div class="step-details">

                            <p>
                                Enter the Main Team name
                                and click Add Team.
                            </p>

                            <img
                                src="../../images/create-team-03.png"
                                alt="Adding a Main Team"
                            >

                        </div>

                    </details>

                </div>

            </div>



            <!-- Common Steps Section -->
            <div class="common-team-section">

                <div class="team-section-title">

                    <span class="team-section-number">3</span>

                    <div>

                        <h3>Common Steps for Both</h3>

                        <p>
                            Follow these steps for both Global Teams
                            and Department-Based Teams.
                        </p>

                    </div>

                </div>


                <!-- Common Step 1 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">1</span>
                        <span>Confirm the Main Team</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Check the team list and confirm that
                            the newly created Main Team appears.
                        </p>

                        <img
                            src="../../images/create-team-04.png"
                            alt="New Main Team"
                        >

                    </div>

                </details>


                <!-- Common Step 2 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">2</span>
                        <span>Click the Plus (+) Icon</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click the Plus (+) icon next to the Main Team
                            to create a Sub-Team.
                        </p>

                        <img
                            src="../../images/create-team-05.png"
                            alt="Plus icon for creating a Sub-Team"
                        >

                    </div>

                </details>


                <!-- Common Step 3 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">3</span>
                        <span>Select the Parent Team</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Select the Parent option to identify
                            which team the new Sub-Team belongs to.
                        </p>

                        <img
                            src="../../images/create-team-06.png"
                            alt="Selecting the Parent Team"
                        >

                    </div>

                </details>


                <!-- Common Step 4 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">4</span>
                        <span>Enter the Sub-Team Name</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Enter the Sub-Team name
                            and click the Add button.
                        </p>

                        <img
                            src="../../images/create-team-07.png"
                            alt="Adding a Sub-Team"
                        >

                    </div>

                </details>


                <!-- Common Step 5 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">5</span>
                        <span>Confirm the Sub-Team</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Check the team list and confirm that
                            the new Sub-Team appears under its Parent Team.
                        </p>

                        <img
                            src="../../images/create-team-08.png"
                            alt="New Sub-Team displayed"
                        >

                    </div>

                </details>


                <!-- Common Step 6 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">6</span>
                        <span>Create Another Sub-Team</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Click the Plus (+) icon next to an existing
                            Sub-Team and repeat the same process.
                        </p>

                        <img
                            src="../../images/create-team-09.png"
                            alt="Creating another Sub-Team"
                        >

                    </div>

                </details>


                <!-- Common Step 7 -->
                <details class="guide-step">

                    <summary>
                        <span class="step-number">7</span>
                        <span>View the Complete Team Hierarchy</span>
                    </summary>

                    <div class="step-details">

                        <p>
                            Review the complete team hierarchy.
                            Main Teams and Sub-Teams are displayed
                            according to their parent-child relationships.
                        </p>

                        <img
                            src="../../images/create-team-10.png"
                            alt="Complete team hierarchy"
                        >

                    </div>

                </details>

            </div>



            <!-- Video Tutorial -->
            <div class="video-tutorial">

                <h3>Video Tutorial</h3>

                <p>
                    Watch this video to see how to create
                    Global Teams, Department Teams, and Sub-Teams.
                </p>

                <video controls preload="metadata" playsinline>

                    <source
                        src="../videos/department-tutorial-2.mp4"
                        type="video/mp4"
                    >

                    Your browser does not support video playback.

                </video>

            </div>


        </section>
    `;
}


// Display the Create Hierarchy Level guide
function showCreateHierarchyLevelGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Add a Hierarchy Level</h2>

                <section class="module-intro">

                    <p>
                        The team hierarchy represents a structure through
                        which employees can be assigned to teams.
                        It is organized into levels, allowing for the
                        creation of additional teams under a main team.
                        Follow these steps to add a Hierarchy Level
                        in VAura.
                    </p>

                </section>

            </div>


            <button class="back-button" data-guide="back-to-departments">
                ← Back
            </button>

        </div>


        <section class="guide-content">


            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Go to Settings → Hierarchy Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        First, click the "Hierarchy Level" tab under Settings.
                    </p>

                    <img
                        src="../../images/add-hierarchy-01.png"
                        alt="Add a hierarchy level"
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
                    <span>Enter suitable names for the Level 1 teams</span>
                </summary>

                <div class="step-details">

                    <p>
                        First, select the Level 1 section and enter suitable
                        names in the two blank fields. These fields allow
                        you to enter both singular and plural names
                        for the team. Once you have entered the names,
                        save your changes. Level 1 represents the main
                        teams in the system.
                    </p>

                    <img
                        src="../../images/add-hierarchy-02.png"
                        alt="Add Level 1 hierarchy names"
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
                    <span>Enter suitable names for the Level 2 teams</span>
                </summary>

                <div class="step-details">

                    <p>
                        Enter suitable names for the Level 2 teams
                        and click the "Save Labels" button.
                        Level 2 teams are created under Level 1 teams.
                    </p>

                    <img
                        src="../../images/add-hierarchy-03.png"
                        alt="Add Level 2 hierarchy names"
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
                    <span>Add a New Level</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can add a new level by clicking this button.
                    </p>

                    <img
                        src="../../images/add-hierarchy-04.png"
                        alt="Add a new hierarchy level"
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
                    <span>View the Team Names</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can view the Level 1 team name by clicking
                        the Employee Management section in the sidebar.
                        For more information, refer to the Employee
                        Management section.
                    </p>

                    <img
                        src="../../images/add-hierarchy-05.png"
                        alt="View hierarchy team names"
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
                    Watch this video to see how to add hierarchy levels.
                </p>

                <video controls preload="metadata" playsinline>

                    <source
                        src="../videos/hierarchylevel-tutorial.mp4"
                        type="video/mp4"
                    >

                    Your browser does not support video playback.

                </video>

            </div>


        </section>
    `;
}