// Simple animation for search icon on input focus
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");
    const searchIcon = document.querySelector(".search-icon");

    searchInput.addEventListener("focus", () => {
        searchIcon.style.color = "#ff3399";
        searchIcon.style.transform = "scale(1.2)";
    });

    searchInput.addEventListener("blur", () => {
        searchIcon.style.color = "#d63384";
        searchIcon.style.transform = "scale(1)";
    });
});
