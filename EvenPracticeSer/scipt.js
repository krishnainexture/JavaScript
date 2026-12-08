// Select all tab buttons
const tabs = document.querySelectorAll(".tab");

// Select all tab content sections
const contents = document.querySelectorAll(".tab-content");

// Add click event to every tab
tabs.forEach(function (tab) {

    tab.addEventListener("click", function (event) {

        // Remove active class from all tabs
        tabs.forEach(function (tab) {
            tab.classList.remove("active");
        });

        // Remove active class from all content sections
        contents.forEach(function (content) {
            content.classList.remove("active");
        });

        // Activate the clicked tab
        event.target.classList.add("active");

        // Get the ID of the required content
        const selectedTab = event.target.dataset.tab;

        // Display the selected content
        document.querySelector("#" + selectedTab).classList.add("active");

    });

});