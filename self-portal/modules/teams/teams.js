/* ==============================
   My Teams Elements
============================== */

const teamRoleButtons = document.querySelectorAll(
    ".team-role-button"
);

const teamRoleContents = document.querySelectorAll(
    ".team-role-content"
);

const teamTabButtons = document.querySelectorAll(
    ".team-tab"
);

const teamTabContents = document.querySelectorAll(
    ".team-tab-content"
);


/* ==============================
   Employee Role Switching
============================== */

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


/* Role Button Navigation */
teamRoleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        showTeamRole(button.dataset.teamRole);

    });

});


/* ==============================
   Team Leader Tab Switching
============================== */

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


/* Tab Button Navigation */
teamTabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        showTeamTab(button.dataset.teamTab);

    });

});


/* ==============================
   Default Overview
============================== */

showTeamRole("employee");

showTeamTab("members");