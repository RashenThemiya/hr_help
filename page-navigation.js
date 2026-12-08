// Restore page visibility after browser Back or Forward
window.addEventListener("pageshow", function() {

    document.body.classList.remove("page-exit");

    document.querySelectorAll(".page-change").forEach(function(element) {

        element.classList.remove("page-change");

    });

});