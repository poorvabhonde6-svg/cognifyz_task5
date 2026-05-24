// =========================
// THEME TOGGLE FUNCTION
// =========================

// Selecting theme button

const themeButton = document.getElementById("themeButton");

// Dark mode status

let darkMode = true;

// Theme toggle functionality

themeButton.addEventListener("click", function () {

    // Light Mode

    if (darkMode) {

        document.body.style.background = "#f8fafc";

        document.body.style.color = "#0f172a";

        themeButton.innerHTML = "Dark Mode";

        darkMode = false;
    }

    // Dark Mode

    else {

        document.body.style.background = "#0f172a";

        document.body.style.color = "white";

        themeButton.innerHTML = "Light Mode";

        darkMode = true;
    }

});


// =========================
// API INTEGRATION
// =========================

// Fetching data from API

fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")

.then(function(response) {

    return response.json();

})

.then(function(data) {

    // Selecting container

    const postsContainer = document.getElementById("postsContainer");

    // Loop through API data

    data.forEach(function(post) {

        // Create post card

        const postCard = document.createElement("div");

        // Add class

        postCard.classList.add("post-card");

        // Add content dynamically

        postCard.innerHTML = `

            <h2>${post.title}</h2>

            <p>${post.body.substring(0, 100)}...</p>

            <button class="read-btn">
                Read More
            </button>

        `;

        // Add card to webpage

        postsContainer.appendChild(postCard);

    });

})

// Error handling

.catch(function(error) {

    console.log("Error fetching API data:", error);

});