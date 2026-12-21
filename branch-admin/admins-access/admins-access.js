
// ==============================
// Admins & Access Elements
// ==============================
const menuLinks = document.querySelectorAll(
    ".employee-menu a"
);

const contentArea = document.querySelector(
    ".employee-content"
);


// ==============================
// Show Main Content
// ==============================
function showAdminsAccess() {

    contentArea.innerHTML = `
        <div class="module-main-heading">

            <h2>Admins &amp; Access</h2>

            <a href="../index.html#modules" class="module-home-back">
                ← Back to Home
            </a>

        </div>

        <section class="module-intro">

            <h3>About the Admins &amp; Access Module</h3>

            <p>
                The Admins &amp; Access module allows users to manage
                employee accounts, roles, and login credentials
                within the branch. Users can also view existing
                branch administrators and assign email addresses
                to their accounts.
            </p>

            <p>
                New branch administrators can only be created
                through the Company Admin portal.
            </p>

        </section>

       <!-- Admins & Access Overview -->
        <section class="employee-overview-section">

            <h3>Overview</h3>

            <p>
                The summary cards display the total number of employees,
                branch administrators, managers, and employee accounts
                within the branch.
            </p>

            <p>
                The Branch Admins section displays existing branch
                administrator accounts, including their usernames,
                email addresses, roles, statuses, and account lock status.
                Users can assign or update their email addresses.
            </p>

            <p>
                <strong>Note:</strong> Branch Admins cannot create new
                branch administrator accounts. This action must be
                performed through the Company Admin portal.
            </p>

            <p>
                The All Employees section displays employee account
                details, assigned roles, and current statuses.
                Users can use the search, filter, and sorting options
                to quickly find specific employees.
            </p>

            <img
                src="../../images/admins-access-overview-01.png"
                alt="Admins and Access overview in the Branch Admin portal"
            >

        </section>

        <!-- What Can You Do Here -->
        <section class="module-actions">

            <h3>What can you do here?</h3>

            <ul>

                <li>
                    <button
                        class="guide-link"
                        data-guide="assign-admin-email"
                    >
                        How to Assign or Update a Branch Admin Email
                    </button>
                </li>

            </ul>

        </section>

    `;

}


// ==============================
// Assign Branch Admin Email Guide
// ==============================
function showAssignAdminEmailGuide() {

    contentArea.innerHTML = `
        <div class="guide-header">

            <div>

                <h2>How to Assign or Update a Branch Admin Email</h2>

                <p>
                    Follow these steps to assign or update
                    a branch administrator's email address.
                </p>

            </div>

            <button
                class="back-button"
                data-guide="back-to-admins-access"
            >
                ← Back
            </button>

        </div>


        <section class="guide-content">

            <!-- Step 1 -->
            <details class="guide-step">

                <summary>
                    <span class="step-number">1</span>
                    <span>Assign or Update the Email Address</span>
                </summary>

                <div class="step-details">

                    <p>
                        In the Branch Admins section, click
                        the pencil icon in the Email column
                        of the relevant branch administrator.
                    </p>

                    <p>
                        Enter a valid email address in the form
                        and click the Save Email button.
                    </p>

                    <img
                        src="../admins-access-images/admin-email-01.png"
                        alt="Assign or update a branch administrator email"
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
                    <span>Confirm the Email Address</span>
                </summary>

                <div class="step-details">

                    <p>
                        After saving successfully, the assigned
                        email address will appear in the Email
                        column of the Branch Admins section.
                    </p>

                    <img
                        src="../admins-access-images/admin-email-02.png"
                        alt="Successfully assigned branch administrator email"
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


// ==============================
// Guide Navigation
// ==============================
contentArea.addEventListener("click", function(event) {

    const guideButton = event.target.closest("[data-guide]");

    if (guideButton) {

        const guideName = guideButton.dataset.guide;

        contentArea.classList.add("page-change");

        setTimeout(function() {

            if (guideName === "assign-admin-email") {

                showAssignAdminEmailGuide();

            } else if (guideName === "back-to-admins-access") {

                showAdminsAccess();

            }

            contentArea.scrollTop = 0;

            requestAnimationFrame(function() {

                requestAnimationFrame(function() {

                    contentArea.classList.remove("page-change");

                });

            });

        }, 200);

        return;

    }


    // ==============================
    // Next Step
    // ==============================
    const nextButton = event.target.closest(".next-step");

    if (nextButton) {

        const currentStep = nextButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);

        if (currentIndex < allSteps.length - 1) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex + 1]
                .setAttribute("open", "");

            allSteps[currentIndex + 1]
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }

        return;

    }


    // ==============================
    // Previous Step
    // ==============================
    const prevButton = event.target.closest(".prev-step");

    if (prevButton) {

        const currentStep = prevButton.closest(".guide-step");

        const allSteps = Array.from(
            contentArea.querySelectorAll(".guide-step")
        );

        const currentIndex = allSteps.indexOf(currentStep);

        if (currentIndex > 0) {

            currentStep.removeAttribute("open");

            allSteps[currentIndex - 1]
                .setAttribute("open", "");

            allSteps[currentIndex - 1]
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }

    }

});


// ==============================
// Default Page
// ==============================
showAdminsAccess();
