const params = new URLSearchParams(window.location.search);

const movieId = Number(params.get("id"));

const movie = movies.find(item => item.id === movieId);

const details = document.getElementById("movie-details");

if (!movie) {

  details.innerHTML = `

    <section class="not-found">

      <p class="eyebrow">ОШИБКА 404</p>

      <h1>Фильм не найден</h1>

      <p>
        Возможно, ссылка неправильная
        или фильм отсутствует в каталоге.
      </p>

      <a class="btn btn-primary" href="../index.html">
        Вернуться на главную
      </a>

    </section>

  `;

} else {

  document.title = `${movie.title} — CINEMA`;

  const saved = JSON.parse(
    localStorage.getItem("cinemaFavorites") || "[]"
  );

  const isSaved = saved.includes(movie.id);

  details.innerHTML = `

    <section class="details-hero">

      <div
        class="details-backdrop"
        style="background-image:url('${movie.backdrop || movie.poster}')"
      ></div>

      <div class="details-poster">

        <img
          src="${movie.poster}"
          alt="Постер ${movie.title}"
          onerror="this.src='https://placehold.co/500x750/1b1e26/ffffff?text=CINEMA'"
        >

      </div>

      <div class="details-copy">

        <p class="eyebrow">
          КОЛЛЕКЦИЯ CINEMA
        </p>

        <h1>${movie.title}</h1>

        <div class="details-facts">

          <span>
            <strong>★ ${movie.rating}</strong> / 10
          </span>

          <span>${movie.year}</span>

          <span>${movie.duration}</span>

        </div>

        <div class="details-tags">

          ${movie.genre.map(genre => `
            <span>${genre}</span>
          `).join("")}

        </div>

        <p class="overview">
          ${movie.description}
        </p>

        <div class="details-facts">

          <span>
            Режиссёр:
            <strong>${movie.director}</strong>
          </span>

        </div>

        <div class="details-actions">

          <button class="btn btn-primary" id="favorite-detail">
            ${isSaved ? "♥ В моём списке" : "♡ Добавить в мой список"}
          </button>

          <a class="btn btn-ghost" href="../index.html#movies">
            ← Каталог
          </a>

        </div>

      </div>

    </section>

    <section class="details-extra">

      <p class="eyebrow">О ФИЛЬМЕ</p>

      <h2>Описание</h2>

      <p class="overview">
        ${movie.description}
      </p>

    </section>

  `;

  document.getElementById("favorite-detail")
    .addEventListener("click", () => {

      let list = JSON.parse(
        localStorage.getItem("cinemaFavorites") || "[]"
      );

      if (list.includes(movie.id)) {

        list = list.filter(id => id !== movie.id);

      } else {

        list.push(movie.id);

      }

      localStorage.setItem(
        "cinemaFavorites",
        JSON.stringify(list)
      );

      document.getElementById("favorite-detail").textContent =
        list.includes(movie.id)
          ? "♥ В моём списке"
          : "♡ Добавить в мой список";

    });

}