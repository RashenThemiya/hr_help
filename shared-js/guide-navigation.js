
// ==========================================
// VAura Shared Guide Navigation
// ==========================================
window.VAuraGuideNavigation = {

    // Smooth content change
    animateContent: function(panel, showContent) {

        panel.classList.add("page-change");

        setTimeout(function() {

            showContent();

            requestAnimationFrame(function() {

                requestAnimationFrame(function() {
                    panel.classList.remove("page-change");
                });

            });

        }, 200);
    },


    // Next and Back buttons inside guide steps
    enableStepButtons: function(panel) {

        panel.addEventListener("click", function(event) {

            const button = event.target.closest(
                ".next-step, .prev-step"
            );

            if (!button) return;

            const currentStep = button.closest(".guide-step");
            const guide = button.closest(".guide-content");

            if (!currentStep || !guide) return;

            const steps = Array.from(
                guide.querySelectorAll(".guide-step")
            );

            const position = steps.indexOf(currentStep);

            const direction = button.classList.contains("next-step")
                ? 1
                : -1;

            const nextStep = steps[position + direction];

            if (!nextStep) return;

            currentStep.removeAttribute("open");
            nextStep.setAttribute("open", "");

            nextStep.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });
    },


    // Save the previous guide location
    enableReferenceLinks: function(panel, getReturnContext) {

        panel.addEventListener("click", function(event) {

            const link = event.target.closest(
                ".reference-guide-link"
            );

            if (!link) return;

            const step = link.closest(".guide-step");

            if (!step || !step.id) return;

            event.preventDefault();

            const returnUrl = new URL(window.location.href);
            const context = getReturnContext();

            Object.keys(context).forEach(function(key) {

                if (context[key]) {

                    returnUrl.searchParams.set(
                        key,
                        context[key]
                    );

                } else {

                    returnUrl.searchParams.delete(key);

                }

            });

            returnUrl.searchParams.set("step", step.id);
            returnUrl.searchParams.delete("reference");

            sessionStorage.setItem(
                "vauraGuideReturn",
                returnUrl.href
            );

            const destination = new URL(link.href);

            destination.searchParams.set(
                "reference",
                "true"
            );

            window.VAuraGuideNavigation.leavePage(
                destination.href
            );

        });
    },


    // Restore the exact guide step
    restoreStep: function(stepId) {

        if (!stepId) return;

        setTimeout(function() {

            const step = document.getElementById(stepId);

            if (!step) return;

            step.setAttribute("open", "");

            step.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 150);
    },


    // Page exit animation
    leavePage: function(url) {

        document.body.classList.add("page-exit");

        setTimeout(function() {
            window.location.href = url;
        }, 250);

    }

};
