
document.addEventListener("DOMContentLoaded", function() {

    // Display welcome message
    console.log("Welcome to My Portfolio Website!");

    // Highlight the current navigation page
    let currentPage = window.location.pathname.split("/").pop();

    let links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#e5bd88";
        }
    });

});