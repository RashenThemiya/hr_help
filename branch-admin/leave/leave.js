
// ==============================
// Leave Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);


// ==============================
// Show Leave Main Content
// ==============================
function showLeave() {

    contentArea.innerHTML = `
        <div class="module-main-heading">

            <h2>Leave</h2>

            <a href="../index.html#modules" class="module-home-back">
                ← Back to Home
            </a>

        </div>


       <!-- About Leave -->
        <section class="module-intro">

            <h3>About the Leave Module</h3>

            <p>
                The Leave module allows users to review and manage
                employee leave requests within the branch.
                Users can track leave request statuses, review
                leave details, and approve or reject requests.
            </p>

        </section>


       <!-- Leave Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The summary cards display the total leave requests,
                pending requests, Team Lead Approved, Manager Approved,
                HR Approved, and rejected requests.
            </p>

            <p>
                Users can search for employees and filter leave requests
                by request category, department, team, and date range.
            </p>

            <p>
                The leave request table displays employee information,
                leave policy, leave type, requested dates, number of
                leave days, application date, status, and approvals.
                Click the eye icon to view more details about a request.
            </p>

            <p>
                <strong>
                    Note: For an employee's leave request to appear here,
                    the employee must have submitted it via the Self Portal;
                    otherwise, the request will not be displayed.
                </strong>
            </p>

            <p>
                Users can approve or reject employee leave requests
                using the available action buttons. If you wish to
                grant leave to an employee, click Approve.
                Otherwise, click Reject.
            </p>

            <img
                src="../leave-images/leave-overview-01.png"
                alt="Leave Management overview and employee leave requests"
            >


            <!-- Leave Approval Details -->
            <div id="leave-approval-details">

                <h3>Understanding Leave Approvals</h3>

                <p>
                    The Status and Approvals columns allow users
                    to track the approval progress of each
                    employee's leave request.
                </p>

                <p>
                    In this example, the leave request has been
                    approved by HR, and the Approvals column
                    displays one approval level.
                </p>

                <p>
                    If multiple approval levels are created and
                    assigned to employees, their leave requests
                    will pass through each approval level,
                    step by step.
                </p>

                <p class="inline-guide-text">

                    <strong>
                        If you need help creating approval levels,
                        use this guide:
                    </strong>

                    <a
                        href="/settings/settings.html?module=approval-levels&amp;guide=add-approval-level"
                        class="inline-guide-link reference-guide-link"
                    >
                        Approval Level Guide

                        <span class="external-link-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M14 3h7v7"></path>
                                <path d="M10 14L21 3"></path>
                                <path
                                    d="M21 14v5a2 2 0 0 1-2 2H5
                                    a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"
                                ></path>
                            </svg>
                        </span>

                    </a>

                </p>

                <p class="inline-guide-text">

                    <strong>
                        If you need help assigning approval levels
                        to employees, use this guide:
                    </strong>

                    <a
                        href="/employee-management/employee-management.html?module=teams"
                        class="inline-guide-link reference-guide-link"
                    >
                        Team Guide

                        <span class="external-link-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M14 3h7v7"></path>
                                <path d="M10 14L21 3"></path>
                                <path
                                    d="M21 14v5a2 2 0 0 1-2 2H5
                                    a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"
                                ></path>
                            </svg>
                        </span>

                    </a>

                </p>

                <img
                    src="../leave-images/leave-overview-02.png"
                    alt="Leave request status and approval details"
                >

            </div>


        </section>


    `;

}



// Reference Guide Navigation
contentArea.addEventListener("click", function(event) {

    const referenceLink = event.target.closest(
        ".reference-guide-link"
    );

    if (!referenceLink) return;

    event.preventDefault();

    const returnUrl = new URL(window.location.href);

    returnUrl.hash = "leave-approval-details";

    sessionStorage.setItem(
        "vauraGuideReturn",
        returnUrl.href
    );

    const destinationUrl = new URL(referenceLink.href);

    destinationUrl.searchParams.set("reference", "true");

    document.body.classList.add("page-exit");

    setTimeout(function() {

        window.location.href = destinationUrl.href;

    }, 250);

});

// ==============================
// Default Page
// ==============================
showLeave();

if (window.location.hash === "#leave-approval-details") {

    setTimeout(function() {

        document.getElementById("leave-approval-details")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    }, 150);

}
