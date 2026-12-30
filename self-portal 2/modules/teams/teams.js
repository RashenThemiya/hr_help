
/* ==============================
   My Teams Elements
============================== */

// Get the Teams content area
const teamsContent = document.querySelector(
    ".self-portal-content"
);

// Get employee role buttons and contents
const teamRoleButtons = document.querySelectorAll(
    ".team-role-button"
);

const teamRoleContents = document.querySelectorAll(
    ".team-role-content"
);

// Get team leader tab buttons and contents
const teamTabButtons = document.querySelectorAll(
    ".team-tab"
);

const teamTabContents = document.querySelectorAll(
    ".team-tab-content"
);


/* ==============================
   Employee Role Switching
============================== */

// Display content according to the selected employee role
function showTeamRole(roleName) {

    // Highlight the selected role
    teamRoleButtons.forEach(function(button) {

        const isActive =
            button.dataset.teamRole === roleName;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });


    // Display the selected role content
    teamRoleContents.forEach(function(content) {

        content.hidden =
            content.id !== "team-" + roleName;

    });

}


// Role Button Navigation
teamRoleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        showTeamRole(button.dataset.teamRole);

    });

});


/* ==============================
   Team Leader Tab Switching
============================== */

// Display the selected team leader tab
function showTeamTab(tabName) {

    // Highlight the selected tab
    teamTabButtons.forEach(function(button) {

        const isActive =
            button.dataset.teamTab === tabName;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });


    // Display the selected tab content
    teamTabContents.forEach(function(content) {

        content.hidden =
            content.id !== "team-tab-" + tabName;

    });

}


// Tab Button Navigation
teamTabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        showTeamTab(button.dataset.teamTab);

    });

});


/* ==============================
   Approve or Reject Leave Requests
============================== */

// Display the guide for approving or rejecting leave requests
function showApproveRejectLeaveGuide() {

    teamsContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Approve or Reject Leave Requests</h2>

                <p>
                    Follow these steps to approve or reject
                    leave requests submitted by employees
                    under your leadership.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-teams"
            >
                ← Back to Teams
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open Leave Requests</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the <strong>Teams You Lead</strong>
                        section and click the <strong>Leave Requests</strong>
                        tab. This option is available only to users
                        with the Lead role.
                    </p>

                    <p>
                        Here, you can view leave requests submitted
                        by employees under your leadership.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-01.png"
                        alt="Teams You Lead Leave Requests tab"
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
                    <span>Click Approve</span>
                </summary>

                <div class="step-details">

                    <p>
                        To approve a leave request, click
                        the <strong>Approve</strong> button.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-02.png"
                        alt="Approve leave request button"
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
                    <span>Confirm Leave Approval</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Approve, you can add
                        an optional note.
                    </p>

                    <p>
                        Then click the <strong>Confirm</strong>
                        button to approve the request.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-03.png"
                        alt="Add an optional note and confirm leave approval"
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
                    <span>View Approved Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, the leave request
                        status will be updated to
                        <strong>Approved</strong>.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-04.png"
                        alt="Leave request status updated to Approved"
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
                    <span>Click Reject</span>
                </summary>

                <div class="step-details">

                    <p>
                        To reject a leave request, click
                        the <strong>Reject</strong> button.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-05.png"
                        alt="Reject leave request button"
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
                    <span>Confirm Leave Rejection</span>
                </summary>

                <div class="step-details">

                    <p>
                        After clicking Reject, you can add
                        an optional note explaining the reason
                        for rejecting the request.
                    </p>

                    <p>
                        Then click the <strong>Confirm</strong>
                        button to reject the request.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-06.png"
                        alt="Add an optional note and confirm leave rejection"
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
                    <span>View Rejected Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, the leave request
                        status will be updated to
                        <strong>Rejected</strong>.
                    </p>

                    <img
                        src="../../images/teams/approve-leave-07.png"
                        alt="Leave request status updated to Rejected"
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

    // Scroll the content area to the top
    teamsContent.scrollTop = 0;

}


/* ==============================
   Approve or Reject WFH Requests
============================== */

// Display the guide for approving or rejecting WFH requests
function showApproveRejectWFHGuide() {

    teamsContent.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Approve or Reject WFH Requests</h2>

                <p>
                    Follow these steps to approve or reject
                    Work From Home requests submitted by
                    employees under your leadership.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-teams"
            >
                ← Back to Teams
            </button>

        </div>


        <!-- Step-by-Step Guide -->
        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Open WFH Requests</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the <strong>Teams You Lead</strong>
                        section and click the <strong>WFH Requests</strong>
                        tab. This option is available only to users
                        with the Lead role.
                    </p>

                    <p>
                        Here, you can view WFH requests submitted
                        by employees under your leadership.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-01.png"
                        alt="Teams You Lead WFH Requests tab"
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
                    <span>Click Approve</span>
                </summary>

                <div class="step-details">

                    <p>
                        To approve a WFH request, click
                        the <strong>Approve</strong> button
                        in the request.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-02.png"
                        alt="Approve WFH request button"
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
                    <span>Confirm WFH Approval</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can add an optional note about
                        the approval.
                    </p>

                    <p>
                        Then click the <strong>Confirm</strong>
                        button to approve the request.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-03.png"
                        alt="Add an optional note and confirm WFH approval"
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
                    <span>View Approved Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, the WFH request
                        status will be updated to
                        <strong>Approved</strong>.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-04.png"
                        alt="WFH request status updated to Approved"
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
                    <span>Click Reject</span>
                </summary>

                <div class="step-details">

                    <p>
                        To reject a WFH request, click
                        the <strong>Reject</strong> button
                        in the request.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-05.png"
                        alt="Reject WFH request button"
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
                    <span>Confirm WFH Rejection</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can add an optional note
                        explaining the reason for rejecting
                        the WFH request.
                    </p>

                    <p>
                        Then click the <strong>Confirm</strong>
                        button to reject the request.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-06.png"
                        alt="Add an optional note and confirm WFH rejection"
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
                    <span>View Rejected Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, the WFH request
                        status will be updated to
                        <strong>Rejected</strong>.
                    </p>

                    <img
                        src="../../images/teams/approve-wfh-07.png"
                        alt="WFH request status updated to Rejected"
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

    // Scroll the content area to the top
    teamsContent.scrollTop = 0;

}


/* ==============================
   Approve or Reject Reimbursement Guide
============================== */

function showApproveRejectReimbursementGuide() {

    teamsContent.innerHTML = `

        <!-- Guide Header -->
        <div class="guide-header">

            <div>
                <h2>How to Approve or Reject a Reimbursement Request</h2>

                <p>
                    Follow these steps to approve or reject reimbursement
                    requests submitted by employees under your leadership.
                </p>
            </div>

            <button class="step-nav-button"
                data-guide="back-to-teams">
                ← Back to Teams
            </button>

        </div>


        <!-- Guide Steps -->
        <div class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step" open>
                <summary>
                    <span class="step-number">1</span>
                    <span>Open the Reimbursements Tab</span>
                </summary>

                <div class="step-details">

                    <p>
                        Select the <strong>Teams You Lead</strong> section
                        and click the <strong>Reimbursements</strong> tab.
                        This option is available only to users with the
                        Lead role. Here, you can view reimbursement requests
                        submitted by employees under your leadership.
                    </p>

                    <img src="../../images/teams/approve-claim-01.png"
                        alt="Teams You Lead Reimbursements tab">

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
                    <span>Click the Approve Button</span>
                </summary>

                <div class="step-details">

                    <p>
                        To approve a reimbursement request, click the
                        <strong>Approve</strong> button.
                    </p>

                    <img src="../../images/teams/approve-claim-02.png"
                        alt="Approve reimbursement request">

                    <div class="step-navigation">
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
                    <span>Add a Note and Select the Month</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can add an optional note and select the month
                        in which the reimbursement expense was spent.
                        After completing these details, click
                        <strong>Confirm</strong>.
                    </p>

                    <img src="../../images/teams/approve-claim-03.png"
                        alt="Add approval note and select reimbursement month">

                    <div class="step-navigation">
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
                    <span>Check the Approved Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, you can see that the
                        reimbursement request status has been updated
                        to <strong>Approved</strong>.
                    </p>

                    <img src="../../images/teams/approve-claim-04.png"
                        alt="Approved reimbursement request status">

                    <div class="step-navigation">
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
                    <span>Click the Reject Button</span>
                </summary>

                <div class="step-details">

                    <p>
                        If you want to reject a reimbursement request,
                        click the <strong>Reject</strong> button.
                    </p>

                    <img src="../../images/teams/approve-claim-05.png"
                        alt="Reject reimbursement request">

                    <div class="step-navigation">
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
                    <span>Add an Optional Note and Confirm</span>
                </summary>

                <div class="step-details">

                    <p>
                        You can add an optional note explaining the
                        rejection. After adding the note, click
                        <strong>Confirm</strong>.
                    </p>

                    <img src="../../images/teams/approve-claim-06.png"
                        alt="Add rejection note and confirm">

                    <div class="step-navigation">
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
                    <span>Check the Rejected Status</span>
                </summary>

                <div class="step-details">

                    <p>
                        After confirmation, you can see that the
                        reimbursement request status has been updated
                        to <strong>Rejected</strong>.
                    </p>

                    <img src="../../images/teams/approve-claim-07.png"
                        alt="Rejected reimbursement request status">

                    <div class="step-navigation">
                        <button class="step-nav-button prev-step">
                           ← Back
                        </button>
                    </div>

                </div>
            </details>

        </div>
    `;

    teamsContent.scrollTop = 0;
}


/* ==============================
   Default Overview
============================== */

// Display Employee role and Members tab by default
showTeamRole("employee");

showTeamTab("members");


/* ==============================
   Guide Button Navigation
   Handles Back, Next and Back to Teams buttons
============================== */

document.addEventListener("click", function(event) {

    // Handle Back to Teams button
    const backButton = event.target.closest(
        '[data-guide="back-to-teams"]'
    );

    if (backButton) {

        // Return to the Teams overview page
        window.location.href = window.location.pathname;

        return;

    }


    // Handle Next and Back step buttons
    const navigationButton = event.target.closest(
        ".next-step, .prev-step"
    );

    if (!navigationButton) return;


    // Get the currently opened guide step
    const currentStep = navigationButton.closest(
        ".guide-step"
    );

    if (!currentStep) return;


    // Get all guide steps
    const allSteps = Array.from(
        currentStep.parentElement.children
    ).filter(function(step) {

        return step.classList.contains("guide-step");

    });


    // Find the current step position
    const currentIndex = allSteps.indexOf(currentStep);

    let targetIndex;


    // Move to the next step
    if (navigationButton.classList.contains("next-step")) {

        targetIndex = currentIndex + 1;

    }

    // Move to the previous step
    else {

        targetIndex = currentIndex - 1;

    }


    // Check whether the target step exists
    if (
        targetIndex >= 0 &&
        targetIndex < allSteps.length
    ) {

        // Close the current step
        currentStep.open = false;

        // Open the target step
        allSteps[targetIndex].open = true;

        // Scroll to the target step
        allSteps[targetIndex].scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

});
