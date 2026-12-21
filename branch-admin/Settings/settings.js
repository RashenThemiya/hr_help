
const menuLinks = document.querySelectorAll(".settings-menu a");
const contentArea = document.querySelector(".settings-content");


// Display module content
function showContent(moduleName, title) {

    if (moduleName === "departments") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Department</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">
                <h3>About the Department Module</h3>

                <p>
                    In the Department tab, users can add new departments,
                    create teams and sub-teams within or outside a department,
                    add hierarchy levels, and assign custom names to hierarchy
                    levels according to their preferences.
                </p>
            </section>

            <section class="module-actions">
                <h3>What can you do here?</h3>

                <ul>
                    <li>
                        <button class="guide-link" data-guide="add-department">
                            How to Add a New Department
                        </button>
                    </li>

                    <li>
                        <button class="guide-link" data-guide="hierarchy-levels">
                            How to Add a Hierarchy Level
                        </button>
                    </li>

                    <li>
                        <button class="guide-link" data-guide="create-teams">
                            How to Create Teams
                        </button>
                    </li>
                </ul>
            </section>
        `;

    } else if (moduleName === "designations") {

        contentArea.innerHTML = `
           <div class="module-main-heading">

                <h2>Designation</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">
                <h3>About the Designation Module</h3>

                <p>
                    In the Designation section, users can create new designations
                    by entering a suitable name, selecting a hierarchy level,
                    and assigning an occupation classification grade.
                </p>
            </section>

            <section class="module-actions">
                <h3>What can you do here?</h3>

                <ul>
                    <li>
                        <button class="guide-link" data-guide="add-designation">
                            How to Add a New Designation
                        </button>
                    </li>
                </ul>
            </section>
        `;

    } else if (moduleName === "leave-policies") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Leave Policies</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">
                <h3>About the Leave Policies Module</h3>

                <p>
                    In the Leave Policies section, users can create and manage
                    leave policies based on leave types, monthly limits,
                    yearly limits, and other available options.
                </p>
            </section>

            <section class="module-actions">
                <h3>What can you do here?</h3>

                <ul>
                    <li>
                        <button class="guide-link" data-guide="add-leave-policy">
                            How to Add a New Leave Policy
                        </button>
                    </li>
                </ul>
            </section>
        `;

    } else if (moduleName === "approval-levels") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Approval Levels</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">
                <h3>About the Approval Levels Module</h3>

                <p>
                    In the Approval Levels section, users can create
                    and manage approval levels used in the system.
                </p>
            </section>

            <section class="module-actions">
                <h3>What can you do here?</h3>

                <ul>
                    <li>
                        <button class="guide-link" data-guide="add-approval-level">
                            How to Add an Approval Level
                        </button>
                    </li>
                </ul>
            </section>
        `;

    } else if (moduleName === "payroll") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Payroll</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">
                <h3>About the Payroll Module</h3>

                <p>
                    The Payroll module helps users configure payroll settings,
                    manage payroll currencies, organize overview order,
                    and manage the payslip structure.
                </p>
            </section>

            <section class="payroll-actions">

                <h3>What can you do here?</h3>

                <div class="payroll-action-grid">

                    <!-- Payroll Configuration -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="payroll-configuration"
                        >
                            Payroll Configuration
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Configure payroll settings such as payroll cycles,
                            pay periods, and general payroll options.
                        </div>

                    </div>


                    <!-- Payroll Currencies -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="payroll-currencies"
                        >
                            Payroll Currencies
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage the currencies used for payroll calculations
                            and salary payments.
                        </div>

                    </div>


                    <!-- Overview Order -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="payroll-overview-order"
                        >
                            Overview Order
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Manage the order in which payroll information
                            is displayed in the payroll overview.
                        </div>

                    </div>


                    <!-- Payslip Structure -->
                    <div class="payroll-action-item">

                        <button
                            class="payroll-guide-button"
                            data-guide="payslip-structure"
                        >
                            Payslip Structure
                            <span>›</span>
                        </button>

                        <div class="payroll-hover-description">
                            Configure how payroll earnings, deductions,
                            and other information appear on payslips.
                        </div>

                    </div>

                </div>

            </section>
        `;

    } else if (moduleName === "expenses") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Expense</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Expense Module</h3>

                <p>
                    The company organizes its expenses into different categories
                    based on their types.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-expense-category"
                        >
                            How to Add an Expense Category
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-expense-assignment-category"
                        >
                            How to Add an Expense Assignment Category
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-expense-type"
                        >
                            How to Add an Expense Type
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-expense-currency"
                        >
                            How to Add an Expense Currency
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="manage-expense-overview-columns"
                        >
                            How to Manage Overview Columns
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="create-expense-excel-template"
                        >
                            How to Create an Excel Template
                        </button>
                    </li>

                </ul>

            </section>
        `;

    } else if (moduleName === "performance") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Performance</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Performance Module</h3>

                <p>
                    The Performance module allows users to configure
                    settings used to evaluate and manage employee performance.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="performance-score-levels"
                        >
                            How to Manage Score Levels
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="create-performance-template"
                        >
                            How to Create a Template
                        </button>
                    </li>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="performance-letter-templates"
                        >
                            How to Create a Letter Template
                        </button>
                    </li>

                </ul>

            </section>
        `;

    }  else if (moduleName === "employment-types") {

            contentArea.innerHTML = `
                <div class="module-main-heading">

                    <h2>Employeement Types</h2>

                    <a href="../index.html#modules" class="module-home-back">
                        ← Back to Home
                    </a>

                </div>

                <section class="module-intro">

                    <h3>About the Employment Types Module</h3>

                    <p>
                        Employment Types help organize employees based on their
                        work arrangement.
                    </p>

                
                </section>


                <section class="module-actions">

                    <h3>What can you do here?</h3>

                    <ul>

                        <li>
                            <button
                                class="guide-link"
                                data-guide="add-employment-type"
                            >
                                How to Add a New Employment Type
                            </button>
                        </li>

                    </ul>

                </section>
            `;

    } else if (moduleName === "holiday-calendar") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Holiday Calendar</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Holiday Calendar Module</h3>

                <p>
                    The Holiday Calendar module allows users
                    to assign and manage holidays in the calendar.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="assign-holiday"
                        >
                            How to Assign a Holiday
                        </button>
                    </li>

                </ul>

            </section>
        `;
    
    
    } else if (moduleName === "shifts") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Shifts</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Shifts Module</h3>

                <p>
                    Shifts define the scheduled working hours
                    of employees in the company.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-shift"
                        >
                            How to Add a Shift
                        </button>
                    </li>

                </ul>

            </section>
        `;
    
    } else if (moduleName === "branch-assets") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Branch Assets</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Branch Assets Module</h3>

                <p>
                    Assets are company-owned items that have value
                    and are used for work.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="add-branch-asset"
                        >
                            How to Create a New Asset
                        </button>
                    </li>

                </ul>

            </section>
        `;    

    } else if (moduleName === "bank-details") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Bank Details</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Bank Details Module</h3>

                <p>
                    Bank Details allows users to create banks,
                    add branches under each bank,
                    manage existing bank and branch details,
                    and import bank information in bulk
                    using an Excel template.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="manage-bank-details"
                        >
                            How to Add and Manage Bank Details
                        </button>
                    </li>

                </ul>

            </section>
        `;

    } else if (moduleName === "biometric-integration") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Biometric Integration</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Biometric Integration Module</h3>

                <p>
                    Biometric Integration is used to connect biometric devices
                    with VAura for employee attendance and related records.
                </p>

            </section>


            <section class="module-info">

                <h3>Current Status</h3>

                <p>
                    No biometric devices are currently configured in the system.
                </p>

                <p>
                    Once a device is configured,
                    setup and management guides can be added here.
                </p>

            </section>
        `;
    
    } else if (moduleName === "onboarding-import") {

        contentArea.innerHTML = `
            <div class="module-main-heading">

                <h2>Onboarding Import</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Onboarding Import Module</h3>

                <p>
                    Onboarding Import allows users to download Excel workbooks
                    for employee onboarding data, choose which employee information
                    to include, and upload the completed workbook
                    for validation and import.
                </p>

            </section>


            <section class="module-actions">

                <h3>What can you do here?</h3>

                <ul>

                    <li>
                        <button
                            class="guide-link"
                            data-guide="onboarding-import-guide"
                        >
                            How to Import Employee Onboarding Data
                        </button>
                    </li>

                </ul>

            </section>
        `;    

    } else if (moduleName === "change-password") {

        contentArea.innerHTML = `
           <div class="module-main-heading">

                <h2>Change Password</h2>

                <a href="../index.html#modules" class="module-home-back">
                    ← Back to Home
                </a>

            </div>

            <section class="module-intro">

                <h3>About the Change Password Module</h3>

                <p>
                    Users can update their account password
                    from this section.
                </p>

            </section>


            <section class="module-actions">

                
                    <div class="simple-guide-info">

                        <h4>How to Update Your Password</h4>

                        <p>
                            Complete the required password fields,
                            then click the Update Password button.
                        </p>

                        <p>
                            When creating a new password,
                            use a strong password that is difficult to guess.
                        </p>

                        <img
                            src="../image2/change-password-01.png"
                            alt="Change Password section"
                        >

                    </div>

            </section>
        `;

    } else {

        contentArea.innerHTML = `
            <h2>${title}</h2>

            <p>
                Guides for this module will be added soon.
            </p>
        `;

    }

}


// Sidebar navigation
menuLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        showContent(
            this.dataset.module,
            this.textContent.trim()
        );

    });

});


// Guide Navigation
contentArea.addEventListener("click", function(event) {

    const guideButton = event.target.closest("[data-guide]");

    if (!guideButton) return;

    const guideName = guideButton.dataset.guide;


    // Start page-change animation
    contentArea.classList.add("page-change");


    setTimeout(function() {

        // Department
        if (guideName === "add-department") {

            showAddDepartmentGuide();

        } else if (guideName === "create-teams") {

            showCreateTeamsGuide();

        } else if (guideName === "hierarchy-levels") {

            showCreateHierarchyLevelGuide();

        } else if (guideName === "back-to-departments") {

            showContent("departments", "Departments");


        // Designation
        } else if (guideName === "add-designation") {

            showAddDesignationGuide();

        } else if (guideName === "back-to-designations") {

            showContent("designations", "Designations");


        // Leave Policies
        } else if (guideName === "add-leave-policy") {

            showAddLeavePoliciesGuide();

        } else if (guideName === "back-to-leave-policies") {

            showContent("leave-policies", "Leave Policies");


        // Approval Levels
        }  else if (guideName === "add-approval-level") {

            showAddApprovalLevelGuide();

            menuLinks.forEach(function(link) {
                link.classList.remove("active");
            });

            const approvalLevelLink = document.querySelector(
                '[data-module="approval-levels"]'
            );

            if (approvalLevelLink) {
                approvalLevelLink.classList.add("active");
            }

        } else if (guideName === "back-to-approval-levels") {

            showContent("approval-levels", "Approval Levels");


        // Payroll Main Options
        } else if (guideName === "payroll-configuration") {

            showPayrollConfigurationGuide();

        } else if (guideName === "payroll-currencies") {

            showPayrollCurrenciesGuide();

        } else if (guideName === "payroll-overview-order") {

            showPayrollOverviewOrderGuide();

        } else if (guideName === "payslip-structure") {

            showPayslipStructureGuide();

        } else if (guideName === "back-to-payroll") {

            showContent("payroll", "Payroll");


        // Payroll Configuration Options
        } else if (guideName === "deduction-types") {

            showDeductionTypesGuide();

        } else if (guideName === "delay-configuration") {

            showDelayConfigurationGuide();

        } else if (guideName === "early-leave-configuration") {

            showEarlyLeaveConfigurationGuide();

        } else if (guideName === "earning-types") {

            showEarningTypesGuide();

        } else if (guideName === "monthly-tax") {

            showMonthlyTaxGuide();

        } else if (guideName === "no-pay-types") {

            showNoPayTypesGuide();

        } else if (guideName === "attendance-no-pay-policy") {

            showAttendanceNoPayPolicyGuide();

        } else if (guideName === "special-earning-tax") {

            showSpecialEarningTaxGuide();

        } else if (guideName === "overtime-configuration") {

            showOvertimeConfigurationGuide();

        } else if (guideName === "overtime-fixed-rate") {

            showOvertimeFixedRateGuide();

        } else if (guideName === "overtime-formula") {

            showOvertimeFormulaGuide();

        } else if (guideName === "reimbursement-types") {

            showReimbursementTypesGuide();

        } else if (guideName === "special-earning-types") {

            showSpecialEarningTypesGuide();

        } else if (guideName === "statutory-contribution-types") {

            showStatutoryContributionTypesGuide();

        } else if (guideName === "add-statutory-contribution") {

            showAddStatutoryContributionGuide();

        } else if (guideName === "existing-statutory-contribution") {

            showExistingStatutoryContributionGuide();

        } else if (guideName === "back-to-payroll-configuration") {

            showPayrollConfigurationGuide();


        // Expense
        } else if (guideName === "add-expense-category") {

            showAddExpenseCategoryGuide();

        } else if (guideName === "back-to-expenses") {

            showContent("expenses", "Expenses");

        } else if (guideName === "add-expense-assignment-category") {

            showAddExpenseAssignmentCategoryGuide();

        } else if (guideName === "add-expense-type") {

            showAddExpenseTypeGuide();

        } else if (guideName === "add-expense-currency") {

            showAddExpenseCurrencyGuide();  
        
        } else if (guideName === "manage-expense-overview-columns") {

            showManageExpenseOverviewColumnsGuide();
        
        } else if (guideName === "create-expense-excel-template") {

            showCreateExpenseExcelTemplateGuide();

        
        //Performance
        } else if (guideName === "performance-score-levels") {

            showPerformanceScoreLevelsGuide();

        } else if (guideName === "back-to-performance") {

            showContent("performance", "Performance");
        } else if (guideName === "create-performance-template") {

            showCreatePerformanceTemplateGuide(); 
        } else if (guideName === "performance-letter-templates") {

             showPerformanceLetterTemplatesGuide();      
        
        

        //Employement Types
        } else if (guideName === "add-employment-type") {

            showAddEmploymentTypeGuide();

        } else if (guideName === "back-to-employment-types") {

            showContent("employment-types", "Employment Types");
        

        //Holiday Calendar
        } else if (guideName === "assign-holiday") {

            showAssignHolidayGuide();

        } else if (guideName === "back-to-holiday-calendar") {

            showContent("holiday-calendar", "Holiday Calendar");
        
        
        //Shifts
        } else if (guideName === "add-shift") {

            showAddShiftGuide();

        } else if (guideName === "back-to-shifts") {

            showContent("shifts", "Shifts");    

        //Branch assets
        } else if (guideName === "add-branch-asset") {

            showAddBranchAssetGuide();

        } else if (guideName === "back-to-branch-assets") {

            showContent("branch-assets", "Branch Assets");
             
        //Bank assets
        } else if (guideName === "manage-bank-details") {

            showManageBankDetailsGuide();

        } else if (guideName === "back-to-bank-details") {

            showContent("bank-details", "Bank Details");
        
        //importing onboarding
        } else if (guideName === "onboarding-import-guide") {

            showOnboardingImportGuide();

        } else if (guideName === "back-to-onboarding-import") {

            showContent("onboarding-import", "Onboarding Import");

        }        
            
        
        // Show new page
        contentArea.classList.remove("page-change");

    }, 200);

});


// Back and Next buttons inside guide steps
contentArea.addEventListener("click", function(event) {

    const nextButton = event.target.closest(".next-step");
    const prevButton = event.target.closest(".prev-step");

    if (!nextButton && !prevButton) return;

    const currentStep = event.target.closest(".guide-step");

    const allSteps = Array.from(
        currentStep.closest(".guide-content")
            .querySelectorAll(".guide-step")
    );

    const currentIndex = allSteps.indexOf(currentStep);


    // Next Step
    if (nextButton) {

        if (currentIndex < allSteps.length - 1) {

            currentStep.open = false;

            allSteps[currentIndex + 1].open = true;

            allSteps[currentIndex + 1].scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }


    // Previous Step
    if (prevButton) {

        if (currentIndex > 0) {

            currentStep.open = false;

            allSteps[currentIndex - 1].open = true;

            allSteps[currentIndex - 1].scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

});


// ==============================
// Open Settings Module From URL
// ==============================
const urlParams = new URLSearchParams(window.location.search);

const requestedModule = urlParams.get("module");
const requestedGuide = urlParams.get("guide");


if (requestedModule) {

    const targetLink = document.querySelector(
        `.settings-menu a[data-module="${requestedModule}"]`
    );

    if (targetLink) {

        menuLinks.forEach(function(link) {
            link.classList.remove("active");
        });

        targetLink.classList.add("active");

        showContent(
            requestedModule,
            targetLink.textContent.trim()
        );

    }

} else {

    // Normal default page
    showContent("departments", "Departments");

}


// ==============================
// Open Exact Guide From URL
// ==============================
if (requestedGuide) {

    setTimeout(function() {

        if (requestedGuide === "add-department") {

            showAddDepartmentGuide();

        } else if (requestedGuide === "create-teams") {

            showCreateTeamsGuide();

        } else if (requestedGuide === "add-designation") {

            showAddDesignationGuide();

        }

    }, 100);

}

// ==============================
// Temporary Reference Back Button
// ==============================
function showReferenceBackButton() {

    const referenceMode =
        urlParams.get("reference");

    const savedReturnUrl =
        sessionStorage.getItem(
            "vauraGuideReturn"
        );


    // Normal Settings navigation
    if (
        referenceMode !== "true" ||
        !savedReturnUrl
    ) {
        return;
    }


    const backButton =
        document.createElement("button");


    backButton.className =
        "reference-back-button";

    backButton.textContent =
        "← Back to Previous Guide";


    document.body.appendChild(
        backButton
    );


    backButton.addEventListener(
        "click",
        function() {

            document.body.classList.add(
                "page-exit"
            );

            setTimeout(function() {

                sessionStorage.removeItem(
                    "vauraGuideReturn"
                );

                window.location.href =
                    savedReturnUrl;

            }, 250);

        }
    );

}


showReferenceBackButton();
