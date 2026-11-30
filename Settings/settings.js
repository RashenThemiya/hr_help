const menuLinks = document.querySelectorAll(".settings-menu a");
const contentArea = document.querySelector(".settings-content");


// Display module content
function showContent(moduleName, title) {

    if (moduleName === "departments") {

        contentArea.innerHTML = `
            <h2>Departments</h2>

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
            <h2>Designations</h2>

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
            <h2>Leave Policies</h2>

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
            <h2>Approval Levels</h2>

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
            <h2>Payroll</h2>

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
            <h2>Expenses</h2>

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
            <h2>Performance</h2>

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
                <h2>Employment Types</h2>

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
            <h2>Holiday Calendar</h2>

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
    
    
    }else {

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


// Show Departments when the page first loads
showContent("departments", "Departments");

