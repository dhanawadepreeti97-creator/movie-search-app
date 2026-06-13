const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResult = document.getElementById("movieResult");

const API_KEY = "3c3674c9";

searchBtn.addEventListener("click", searchMovie);

movieInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});

async function searchMovie() {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        movieResult.innerHTML =
            "<p class='error'>⚠ Please enter a movie name.</p>";
        return;
    }

    movieResult.innerHTML =
        "<h3 class='loading'>🎬 Searching Movie...</h3>";

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${API_KEY}`
        );

        const data = await response.json();

        if (data.Response === "False") {
            movieResult.innerHTML =
                "<p class='error'>❌ Movie not found!</p>";
            return;
        }

        movieResult.innerHTML = `
            <div class="movie-card">

                <img src="${data.Poster}" alt="${data.Title}">

                <div class="movie-info">
                    <h2>${data.Title}</h2>

                    <p><strong>📅 Year:</strong> ${data.Year}</p>

                    <p><strong>🎭 Genre:</strong> ${data.Genre}</p>

                    <p><strong>⭐ IMDb Rating:</strong> ${data.imdbRating}</p>

                    <p><strong>🎬 Director:</strong> ${data.Director}</p>

                    <p><strong>🎭 Actors:</strong> ${data.Actors}</p>

                    <p><strong>📝 Plot:</strong> ${data.Plot}</p>

                    <p><strong>🌍 Language:</strong> ${data.Language}</p>

                    <p><strong>🏆 Awards:</strong> ${data.Awards}</p>
                </div>

            </div>
        `;

    } catch (error) {

        movieResult.innerHTML =
            "<p class='error'>⚠ Something went wrong. Please try again.</p>";

        console.error(error);
    }
}