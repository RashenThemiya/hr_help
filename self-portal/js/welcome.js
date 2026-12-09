/* ==============================
   Self Portal Module Search
============================== */

const moduleSearch = document.getElementById(
    "self-portal-search"
);

const moduleCards = document.querySelectorAll(
    ".portal-explore-modules .module-card"
);

const noModuleResults = document.getElementById(
    "no-module-results"
);


moduleSearch.addEventListener("input", function() {

    const searchValue = moduleSearch.value
        .toLowerCase()
        .trim();

    let visibleModules = 0;

    moduleCards.forEach(function(card) {

        const moduleName = card.textContent.toLowerCase();

        const isMatch = moduleName.includes(searchValue);

        card.hidden = !isMatch;

        if (isMatch) {
            visibleModules++;
        }

    });

    noModuleResults.hidden = visibleModules !== 0;

});