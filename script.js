// Select elements
const searchInput = document.querySelector(".search-container input");
const searchButton = document.querySelectorAll(".buttons button")[0]; // First button

// Function to perform search
function performSearch() {
  const query = searchInput.value.trim();
  if (query) {
    // Redirect browser to Google search results page
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
}

// Search button click
searchButton.addEventListener("click", performSearch);

// Press Enter in input box
searchInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    performSearch();
  }
});