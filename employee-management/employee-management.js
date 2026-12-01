const menuLinks = document.querySelectorAll(".employee-menu a");
const contentArea = document.querySelector(".employee-content");


function showContent(moduleName) {

    if (moduleName === "employees") {

        contentArea.innerHTML = `
            <h2>Employees</h2>

            <section class="module-intro">

                <h3>About the Employees Section</h3>

                <p>
                    The Employees section allows users to view
                    and manage employee information in VAura.
                </p>

            </section>
        `;

    } else if (moduleName === "teams") {

        contentArea.innerHTML = `
            <h2>Teams</h2>

            <section class="module-intro">

                <h3>About the Teams Section</h3>

                <p>
                    The Teams section allows users to view
                    and manage employee teams in VAura.
                </p>

            </section>
        `;

    }

}


menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();


        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });


        link.classList.add("active");


        const moduleName = link.dataset.module;


        // Start animation
        contentArea.classList.add("page-change");


        setTimeout(function() {

            showContent(moduleName);

            // Finish animation
            contentArea.classList.remove("page-change");

        }, 200);

    });

});


showContent("employees");