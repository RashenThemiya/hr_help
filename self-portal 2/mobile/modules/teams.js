
/* ==============================
   My Teams About and Overview
============================== */

function showMobileTeams() {

    mobileContent.insertAdjacentHTML("beforeend", `

        <section class="module-intro">

            <h3>About the My Teams Module</h3>

            <p>
                The My Teams module allows employees to view
                their assigned teams and team member information.
                Lead Employees can also view team attendance
                and manage leave and WFH requests.
            </p>

        </section>


        <section class="employee-overview-section">

            <h3>My Teams Overview</h3>

            <p>
                Tap <strong>More</strong> in the bottom
                navigation bar and select
                <strong>My Teams</strong>.
            </p>


            <h4>1. Member View</h4>

            <p>
                Displays the teams assigned to the employee,
                team information and team members.
            </p>

            <p>
                Employees can select a team to view
                its members.
            </p>


            <h4>2. Team Members</h4>

            <p>
                Displays team member names, designations
                and current employment status.
            </p>

            <p>
                Use the search bar to find a team member.
            </p>

            <p>
                Tap a team member to view their
                available employee and team information.
            </p>


            <h4>3. Lead View</h4>

            <p class="notification-note">
                <strong>Note:</strong>
                The Lead section is only available
                to Lead Employees.
            </p>

            <p>
                Tap <strong>Lead</strong> to access
                the Team Lead Panel.
            </p>

            <p>
                This panel displays the teams you lead
                and provides the following tabs:
            </p>

            <p>
                <strong>Members:</strong>
                View team members and their information.
            </p>

            <p>
                <strong>Attendance:</strong>
                View team members' attendance records.
            </p>

            <p>
                <strong>Leave:</strong>
                View and manage team leave requests.
            </p>

            <p>
                <strong>WFH:</strong>
                View and manage team work from home requests.
            </p>

            <p>
                <strong>Claims:</strong>
                View and manage team reimbursement requests.
            </p>


            <h4>4. Team Attendance</h4>

            <p>
                Displays individual attendance records,
                assigned shifts, attendance status
                and recorded working hours.
            </p>


            <h4>5. Team Leave Requests</h4>

            <p>
                Displays team members' leave requests,
                leave types, requested dates, duration
                and approval status.
            </p>

            <p>
                Lead Employees can review request details
                and approve or reject requests assigned
                to them for approval.
            </p>


            <h4>6. Team WFH Requests</h4>

            <p>
                Displays team members' work from home
                requests, requested dates, work location
                and approval status.
            </p>

            <p>
                Lead Employees can review, approve
                or reject requests assigned to them
                for approval.
            </p>

            <h4>7. Team Claims Requests</h4>

            <p>
                Displays reimbursement claims submitted
                by team members and their current status.
            </p>

            <p>
                Lead Employees can review reimbersment details
                and approve or reject requests assigned
                to them for approval.
            </p>

            <!-- Supporting Screenshots -->

            <h4>Supporting Screenshots</h4>

            <p>
                Refer to the following screenshots for a
                visual overview of the My Teams module.
            </p>

            <div class="mobile-overview-images">

                <img src="images/teams/teams-overview-01.jpg"
                    alt="My Teams overview screenshot 1">

                <img src="images/teams/teams-overview-2.png"
                    alt="My Teams overview screenshot 2">

                <img src="images/teams/teams-overview-3.png"
                    alt="My Teams overview screenshot 3">

                <img src="images/teams/teams-overview-4.png"
                    alt="My Teams overview screenshot 4">

                <img src="images/teams/teams-overview-5.png"
                    alt="My Teams overview screenshot 5">

                <img src="images/teams/teams-overview-6.png"
                    alt="My Teams overview screenshot 6">

            </div>

        </section>

    `);

}


/* ==============================
   How to Approve or Reject Leave Requests
============================== */

function showMobileLeaveApprovalGuide() {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Approve or Reject Leave Requests</h2>

                <p>
                    Follow these steps to review and approve
                    or reject employee leave requests as a Lead.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('teams')">

                    ← Back to My Teams

                </button>

            </div>

         </div>


        <div class="guide-content mobile-leave-approval-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the Leave Tab as a Lead
                </summary>

                <div class="step-details">

                    <p>
                        Leave request approval is available
                        only to users with the <strong>Lead</strong>
                        role.
                    </p>

                    <p>
                        First, select the <strong>Lead</strong>
                        option and then tap the
                        <strong>Leave</strong> tab.
                    </p>

                    <img src="images/teams/leave-approval-1.png"
                         alt="Select Lead option and open Leave tab">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(2)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Review Employee Leave Requests
                </summary>

                <div class="step-details">

                    <p>
                        In the Leave tab, you can view
                        leave requests submitted by employees
                        that require your approval.
                    </p>

                    <p>
                        Review the request and decide whether
                        to approve or reject it.
                    </p>

                    <p>
                        To approve the request, tap the
                        <strong>Approve</strong> button.
                    </p>

                    <img src="images/teams/leave-approval-2.png"
                         alt="Review employee leave requests and approve">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Add an Approval Note
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Approve</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note if necessary.
                        However, adding a note is optional.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Confirm</strong> button.
                    </p>

                    <img src="images/teams/leave-approval-3.png"
                         alt="Add an optional approval note and confirm">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Review the Approved Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the approval,
                        the request will disappear from
                        your pending Leave requests list.
                    </p>

                    <p>
                        This indicates that the request
                        has been processed and is no longer
                        displayed in the pending approval list.
                    </p>

                    <img src="images/teams/leave-approval-4.png"
                         alt="Approved leave request removed from pending list">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    Reject an Employee Leave Request
                </summary>

                <div class="step-details">

                    <p>
                        If you want to reject an employee's
                        leave request, tap the
                        <strong>Reject</strong> button
                        on the relevant request.
                    </p>

                    <img src="images/teams/leave-approval-5.png"
                         alt="Reject an employee leave request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(4)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(6)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    Add a Rejection Note
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Reject</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note explaining
                        the reason for rejection.
                        However, adding a note is optional.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Reject</strong>
                        button to confirm the rejection.
                    </p>

                    <img src="images/teams/leave-approval-6.png"
                         alt="Add an optional rejection note and confirm rejection">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(5)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(7)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 7 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">7</span>
                    Review the Rejected Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the rejection,
                        you can see the rejected request
                        in the relevant rejected requests
                        section.
                    </p>

                    <img src="images/teams/leave-approval-7.png"
                         alt="View the rejected employee leave request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileLeaveApprovalStep(6)">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- Back to Top Button -->
            <div class="mobile-guide-back-to-top">

                <button class="step-nav-button"
                        type="button"
                        onclick="scrollToMobileGuideTop()">

                    ↑ Back to Top

                </button>

            </div>

        </div>

    `;

    document.title =
        "How to Approve or Reject Leave Requests | VAura Self Portal Mobile Guide";

    highlightMobileModule("teams");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Leave Approval Step Navigation
============================== */

function goToMobileLeaveApprovalStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-leave-approval-guide .guide-step"
    );

    if (!steps[stepNumber - 1]) return;

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    steps[stepNumber - 1].scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

/* ==============================
   How to Approve or Reject WFH Requests
============================== */

function showMobileWFHApprovalGuide() {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Approve or Reject WFH Requests</h2>

                <p>
                    Follow these steps to review and approve
                    or reject employee WFH requests as a Lead.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('teams')">

                    ← Back to My Teams

                </button>

            </div>

        </div>


        <div class="guide-content mobile-wfh-approval-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the WFH Tab as a Lead
                </summary>

                <div class="step-details">

                    <p>
                        WFH request approval is available
                        only to users with the <strong>Lead</strong>
                        role.
                    </p>

                    <p>
                        First, select the <strong>Lead</strong>
                        option and then tap the
                        <strong>WFH</strong> tab.
                    </p>

                    <img src="images/teams/wfh-approval-1.png"
                         alt="Select Lead option and open WFH tab">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(2)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Review Employee WFH Requests
                </summary>

                <div class="step-details">

                    <p>
                        In the WFH tab, you can view
                        WFH requests submitted by employees
                        that require your approval.
                    </p>

                    <p>
                        Review each request and decide whether
                        to approve or reject it.
                    </p>

                    <p>
                        To approve a request, tap the
                        <strong>Approve</strong> button.
                    </p>

                    <img src="images/teams/wfh-approval-2.png"
                         alt="Review employee WFH requests and approve">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Add an Approval Note
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Approve</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note if necessary.
                        However, adding a note is optional.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Confirm</strong> button.
                    </p>

                    <img src="images/teams/wfh-approval-3.png"
                         alt="Add an optional approval note and confirm">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Review the Approved Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the approval,
                        the request form will be updated
                        to show the <strong>Approved</strong>
                        status.
                    </p>

                    <img src="images/teams/wfh-approval-4.png"
                         alt="Review the approved WFH request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    Reject an Employee WFH Request
                </summary>

                <div class="step-details">

                    <p>
                        If you want to reject an employee's
                        WFH request, tap the
                        <strong>Reject</strong> button
                        on the relevant request.
                    </p>

                    <img src="images/teams/wfh-approval-5.png"
                         alt="Reject an employee WFH request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(4)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(6)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    Add a Rejection Note
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Reject</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note explaining
                        the reason for rejection.
                        However, adding a note is optional.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Confirm</strong> button.
                    </p>

                    <img src="images/teams/wfh-approval-6.png"
                         alt="Add an optional rejection note and confirm">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(5)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(7)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 7 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">7</span>
                    Review the Rejected Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the rejection,
                        the request form will be updated
                        to show the <strong>Rejected</strong>
                        status.
                    </p>

                    <img src="images/teams/wfh-approval-7.png"
                         alt="Review the rejected WFH request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileWFHApprovalStep(6)">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- Back to Top Button -->
            <div class="mobile-guide-back-to-top">

                <button class="step-nav-button"
                        type="button"
                        onclick="scrollToMobileGuideTop()">

                    ↑ Back to Top

                </button>

            </div>

        </div>

    `;

    document.title =
        "How to Approve or Reject WFH Requests | VAura Self Portal Mobile Guide";

    highlightMobileModule("teams");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   WFH Approval Step Navigation
============================== */

function goToMobileWFHApprovalStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-wfh-approval-guide .guide-step"
    );

    if (!steps[stepNumber - 1]) return;

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    steps[stepNumber - 1].scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

/* ==============================
   How to Approve or Reject Reimbursement Requests
============================== */

function showMobileClaimApprovalGuide() {

    mobileContent.innerHTML = `

        <div class="guide-header">

            <div>

                <h2>How to Approve or Reject Reimbursement Requests (Claims)</h2>

                <p>
                    Follow these steps to review and approve
                    or reject employee reimbursement requests
                    as a Lead.
                </p>

            </div>

            <div class="mobile-guide-header-actions">

                <button class="back-button"
                        type="button"
                        onclick="showMobileModule('teams')">

                    ← Back to My Teams

                </button>

            </div>

        </div>


        <div class="guide-content mobile-claim-approval-guide">

            <!-- Step 1 -->
            <details class="guide-step" open>

                <summary>
                    <span class="step-number">1</span>
                    Open the Claims Tab as a Lead
                </summary>

                <div class="step-details">

                    <p>
                        Reimbursement request approval is available
                        only to users with the <strong>Lead</strong>
                        role.
                    </p>

                    <p>
                        First, select the <strong>Lead</strong>
                        option and then tap the
                        <strong>Claims</strong> tab.
                    </p>

                    <img src="images/teams/claim-approval-1.png"
                         alt="Select Lead option and open Claims tab">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(2)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 2 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">2</span>
                    Review Employee Reimbursement Requests
                </summary>

                <div class="step-details">

                    <p>
                        In the Claims tab, you can view
                        reimbursement requests submitted by
                        employees that require your approval.
                    </p>

                    <p>
                        Review each request and decide whether
                        to approve or reject it.
                    </p>

                    <p>
                        To approve a request, tap the
                        <strong>Approve</strong> button.
                    </p>

                    <img src="images/teams/claim-approval-2.png"
                         alt="Review employee reimbursement requests and approve">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(1)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(3)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 3 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">3</span>
                    Add Approval Details
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Approve</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note if necessary.
                        However, adding a note is optional.
                    </p>

                    <p>
                        Select the relevant month for the claim.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Confirm</strong> button.
                    </p>

                    <img src="images/teams/claim-approval-3.png"
                         alt="Add an optional note, select the claim month and confirm">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(2)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(4)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 4 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">4</span>
                    Review the Approved Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the approval,
                        the request will be updated to show
                        the <strong>Approved</strong> status.
                    </p>

                    <img src="images/teams/claim-approval-4.png"
                         alt="Review the approved reimbursement request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(3)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(5)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 5 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">5</span>
                    Reject an Employee Reimbursement Request
                </summary>

                <div class="step-details">

                    <p>
                        If you want to reject an employee's
                        reimbursement request, tap the
                        <strong>Reject</strong> button
                        on the relevant request.
                    </p>

                    <img src="images/teams/claim-approval-5.png"
                         alt="Reject an employee reimbursement request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(4)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(6)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 6 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">6</span>
                    Add a Rejection Note
                </summary>

                <div class="step-details">

                    <p>
                        After tapping the
                        <strong>Reject</strong> button,
                        a confirmation form will appear.
                    </p>

                    <p>
                        You can add a note explaining
                        the reason for rejection.
                        However, adding a note is optional.
                    </p>

                    <p>
                        After completing the form,
                        tap the <strong>Confirm</strong> button.
                    </p>

                    <img src="images/teams/claim-approval-6.png"
                         alt="Add an optional rejection note and confirm">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(5)">
                            ← Back
                        </button>

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(7)">
                            Next →
                        </button>

                    </div>

                </div>

            </details>


            <!-- Step 7 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">7</span>
                    Review the Rejected Request
                </summary>

                <div class="step-details">

                    <p>
                        After confirming the rejection,
                        the request will be updated to show
                        the <strong>Rejected</strong> status.
                    </p>

                    <img src="images/teams/claim-approval-7.png"
                         alt="Review the rejected reimbursement request">

                    <div class="mobile-step-nav">

                        <button class="step-nav-button"
                                type="button"
                                onclick="goToMobileClaimApprovalStep(6)">
                            ← Back
                        </button>

                    </div>

                </div>

            </details>


            <!-- Back to Top Button -->
            <div class="mobile-guide-back-to-top">

                <button class="step-nav-button"
                        type="button"
                        onclick="scrollToMobileGuideTop()">

                    ↑ Back to Top

                </button>

            </div>

        </div>

    `;

    document.title =
        "How to Approve or Reject Reimbursement Requests | VAura Self Portal Mobile Guide";

    highlightMobileModule("teams");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Claim Approval Step Navigation
============================== */

function goToMobileClaimApprovalStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-claim-approval-guide .guide-step"
    );

    if (!steps[stepNumber - 1]) return;

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    steps[stepNumber - 1].scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}




/* ==============================
   How to Set Up Goals Guide
============================== */

function showMobileGoalSetupGuide() {

    mobileContent.innerHTML = `

        <section class="mobile-guide-page mobile-goal-setup-guide">

            <!-- Guide Header -->
            <div class="guide-header">

                <div>
                    <h2>How to Set Up Goals</h2>

                    <p>
                        Follow these steps to set up goals for the
                        employees and teams you lead.
                    </p>
                </div>

                <div class="mobile-guide-header-actions">

                    <button class="back-button"
                            type="button"
                            onclick="showMobileModule('teams')">
                        ← Back to Teams
                    </button>

                </div>

            </div>


            <!-- Guide Steps -->
            <div class="guide-content">

                <div class="guide-steps">

                    <!-- Step 1 -->
                    <details class="guide-step" open>

                        <summary>
                            <span class="step-number">1</span>
                            Select Employees or Teams
                        </summary>

                        <div class="step-details">

                            <p>
                                Before HR activates the performance cycle,
                                you can select individual employees or use
                                the Select button to set up goals for multiple
                                employees together. You can set up the teams
                                you lead and their sub-teams. HR will set up
                                your own team.
                            </p>

                            <img src="images/teams/goal-setup-1.png"
                                 alt="Select employees or teams">

                            <div class="mobile-step-nav first-step-nav">

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(2)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 2 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">2</span>
                            Open the Goal Setup Interface
                        </summary>

                        <div class="step-details">

                            <p>
                                After selecting the employees or teams,
                                you can access the goal setup interface.
                                Here, you can set up criteria and goals
                                using an existing template or create them
                                manually.
                            </p>

                            <img src="images/teams/goal-setup-2.png"
                                 alt="Goal setup interface">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(1)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(3)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 3 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">3</span>
                            Choose a Template
                        </summary>

                        <div class="step-details">

                            <p>
                                If you want to use an existing template,
                                click the Choose a Template button.
                            </p>

                            <img src="images/teams/goal-setup-3.png"
                                 alt="Choose a template">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(2)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(4)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 4 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">4</span>
                            Preview an Existing Template
                        </summary>

                        <div class="step-details">

                            <p>
                                Select one of the available templates
                                to preview its details before applying it.
                            </p>

                            <img src="images/teams/goal-setup-4.png"
                                 alt="Preview an existing template">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(3)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(5)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 5 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">5</span>
                            Customize and Apply the Template
                        </summary>

                        <div class="step-details">

                            <p>
                                Make any necessary changes to the selected
                                template. Once you are satisfied, click
                                Apply Template.
                            </p>

                            <img src="images/teams/goal-setup-5.png"
                                 alt="Customize and apply the template">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(4)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(6)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 6 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">6</span>
                            Continue to Evaluators
                        </summary>

                        <div class="step-details">

                            <p>
                                After applying the template, click
                                Continue to Evaluators to proceed
                                to the evaluator settings.
                            </p>

                            <img src="images/teams/goal-setup-6.png"
                                 alt="Continue to evaluators">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(5)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(7)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 7 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">7</span>
                            Save Evaluator Rules
                        </summary>

                        <div class="step-details">

                            <p>
                                Make the necessary changes to the evaluator
                                settings. Once completed, click
                                Save Evaluator Rules.
                            </p>

                            <img src="images/teams/goal-setup-7.png"
                                 alt="Save evaluator rules">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(6)">
                                    ← Back
                                </button>

                                <button class="step-nav-button next-step"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(8)">
                                    Next →
                                </button>

                            </div>

                        </div>

                    </details>


                    <!-- Step 8 -->
                    <details class="guide-step">

                        <summary>
                            <span class="step-number">8</span>
                            Check Employee Status
                        </summary>

                        <div class="step-details">

                            <p>
                                After saving the evaluator rules, you can
                                view the employees' status. Successfully
                                configured employees will appear with
                                the Ready status.
                            </p>

                            <img src="images/teams/goal-setup-8.png"
                                 alt="Employees with Ready status">

                            <div class="mobile-step-nav">

                                <button class="step-nav-button"
                                        type="button"
                                        onclick="goToMobileGoalSetupStep(7)">
                                    ← Back
                                </button>

                            </div>

                        </div>

                    </details>

                </div>

            </div>


            <div class="mobile-guide-back-to-top"
                 onclick="scrollToMobileGuideTop()">
                ↑
            </div>

            <div class="mobile-guide-bottom-space"></div>

        </section>

    `;


    document.title =
        "How to Set Up Goals | VAura Self Portal Mobile Guide";

    highlightMobileModule("teams");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* ==============================
   Goal Setup Step Navigation
============================== */

function goToMobileGoalSetupStep(stepNumber) {

    const steps = document.querySelectorAll(
        ".mobile-goal-setup-guide .guide-step"
    );

    if (stepNumber < 1 || stepNumber > steps.length) {
        return;
    }

    steps.forEach(function(step, index) {

        step.open = index === stepNumber - 1;

    });

    const targetStep = steps[stepNumber - 1];

    targetStep.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
