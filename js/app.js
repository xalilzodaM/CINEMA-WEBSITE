const grid = document.getElementById("movie-grid");
const favoritesGrid = document.getElementById("favorites-grid");
const searchInput = document.getElementById("search-input");

const genreList = document.getElementById("genre-list");

let activeGenre = "Все";
let searchTerm = "";

let favorites = JSON.parse(
  localStorage.getItem("cinemaFavorites") || "[]"
);

const genres = [
  "Все",
  ...new Set(movies.flatMap(movie => movie.genre))
];

function movieCard(movie) {

  const isFavorite = favorites.includes(movie.id);

  return `
    <article class="movie-card">

      <div class="poster-wrap" data-open="${movie.id}">

        <img
          src="${movie.poster}"
          alt="Постер фильма ${movie.title}"
          loading="lazy"
          onerror="this.src='https://placehold.co/500x750/1b1e26/ffffff?text=CINEMA'"
        >

        <span class="rating">
          ★ ${movie.rating}
        </span>

        <button
          class="favorite-btn ${isFavorite ? "is-favorite" : ""}"
          data-favorite="${movie.id}"
          aria-label="Добавить в избранное"
        >
          ${isFavorite ? "♥" : "♡"}
        </button>

        <div class="poster-overlay"></div>

      </div>

      <div class="card-info" data-open="${movie.id}">

        <h3 class="card-title">
          ${movie.title}
        </h3>

        <div class="card-meta">
          <span>${movie.year}</span>
          <span>•</span>
          <span>${movie.genre[0]}</span>
        </div>

      </div>

    </article>
  `;
}

function renderGenres() {

  genreList.innerHTML = genres.map(genre => `

    <button
      class="genre-chip ${genre === activeGenre ? "selected" : ""}"
      data-genre="${genre}"
    >
      ${genre}
    </button>

  `).join("");

}

function renderMovies() {

  const filtered = movies.filter(movie => {

    const matchesGenre =
      activeGenre === "Все" ||
      movie.genre.includes(activeGenre);

    const matchesSearch =
      movie.title.toLowerCase().includes(
        searchTerm.toLowerCase()
      );

    return matchesGenre && matchesSearch;

  });

  grid.innerHTML = filtered.map(movieCard).join("");

  document.getElementById("result-count").textContent =
    `${filtered.length} фильмов`;

  document.getElementById("catalog-title").textContent =
    searchTerm
      ? "Результаты поиска"
      : activeGenre === "Все"
        ? "Популярные фильмы"
        : activeGenre;

  document.getElementById("empty-state")
    .classList.toggle("hidden", filtered.length > 0);

}

function renderFavorites() {

  const selected = movies.filter(movie =>
    favorites.includes(movie.id)
  );

  favoritesGrid.innerHTML =
    selected.map(movieCard).join("");

  document.getElementById("favorites-empty")
    .classList.toggle("hidden", selected.length > 0);

  document.getElementById("favorite-count").textContent =
    favorites.length;

}

function toggleFavorite(id) {

  if (favorites.includes(id)) {

    favorites = favorites.filter(item => item !== id);

  } else {

    favorites.push(id);

  }

  localStorage.setItem(
    "cinemaFavorites",
    JSON.stringify(favorites)
  );

  renderMovies();
  renderFavorites();

}

document.addEventListener("click", event => {

  const favoriteButton =
    event.target.closest("[data-favorite]");

  if (favoriteButton) {

    event.stopPropagation();

    toggleFavorite(Number(favoriteButton.dataset.favorite));

    return;

  }

  const genreButton =
    event.target.closest("[data-genre]");

  if (genreButton) {

    activeGenre = genreButton.dataset.genre;

    renderGenres();
    renderMovies();

    document.getElementById("movies")
      .scrollIntoView({ behavior: "smooth" });

    return;

  }

  const movieTarget =
    event.target.closest("[data-open]");

  if (movieTarget) {

    window.location.href =
      `pages/movie.html?id=${movieTarget.dataset.open}`;

  }

});

searchInput.addEventListener("input", event => {

  searchTerm = event.target.value.trim();

  renderMovies();

});

document.getElementById("clear-filter")
  .addEventListener("click", () => {

    activeGenre = "Все";
    searchTerm = "";
    searchInput.value = "";

    renderGenres();
    renderMovies();

  });

document.getElementById("reset-search")
  .addEventListener("click", () => {

    activeGenre = "Все";
    searchTerm = "";
    searchInput.value = "";

    renderGenres();
    renderMovies();

  });

document.getElementById("mobile-menu")
  .addEventListener("click", () => {

    document.querySelector(".main-nav")
      .classList.toggle("open");

  });

// Запускаем сайт

renderGenres();
renderMovies();
renderFavorites();