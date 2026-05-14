const filterList = document.querySelector(".filter ul");
const cardContainer = document.querySelector(".cardContainer");

const getCards = async () => {
    try {
        const response = await fetch("dbHeroes.json");
        return await response.json();
    } catch (err) {
        console.log(err.message);
    }
};

//Функция помощник
const checkField = (value) => {
    return value ? value : "—";
};

const renderCard = (heroes) => {
    cardContainer.innerHTML = "";
    let cards = ``;
    heroes.forEach((hero) => {
        cards += `<article class="hero-card">
                    <img src="${checkField(hero.photo)}" alt="${hero.name}">
                    <div class="hero-info">
                        <h3>${hero.name}</h3>
                        <p>День рождения: ${checkField(hero.birthDay)}</p>
                        <p>День смерти: ${checkField(hero.deathDay)}</p>
                        <p>Актер: ${checkField(hero.actors)}</p>
                        <p>Гендер: ${checkField(hero.gender)}</p>
                        <p>Раса: ${checkField(hero.species)}</p>
                        <div>Список фильмов: ${
                            hero.movies && hero.movies.length > 0
                                ? `<ul>${hero.movies.map((m) => `<li>${m}</li>`).join("")}</ul>`
                                : "<p>Нет фильмов</p>"
                        }</div>
                        <p>Статус: ${checkField(hero.status)}</p>
                    </div>
                  </article>`;
    });

    cardContainer.innerHTML = cards;
};

const renderFilter = (movies) => {
    let items = `<li class="active" >Все герои</li>`;
    items += `<li>Нет фильмов</li>`;

    movies.forEach((movie) => {
        items += `<li>${movie}</li>`;
    });

    filterList.innerHTML = items;
};

const filter = (text) => {
    if (text === "Все герои") {
        renderCard(heroes);
    } else if (text === "Нет фильмов") {
        const noMoviesHeroes = heroes.filter((hero) => {
            return !hero.movies || hero.movies.length === 0;
        });
        renderCard(noMoviesHeroes);
    } else {
        const filtered = heroes.filter((hero) => {
            return hero.movies && hero.movies.includes(text);
        });
        renderCard(filtered);
    }
};

const setupFilters = () => {
    filterList.addEventListener("click", (e) => {
        if (e.target.closest("li")) {
            document.querySelectorAll(".filter li").forEach((item) => {
                item.classList.remove("active");
            });

            e.target.closest("li").classList.add("active");
            filter(e.target.textContent);
        }
    });
};

let heroes = [];
const initHeroes = async () => {
    heroes = await getCards();

    let allMovies = [];
    heroes.forEach((hero) => {
        if (hero.movies && hero.movies.length > 0) {
            allMovies.push(...hero.movies);
        }
    });
    const uniqueMovies = [...new Set(allMovies)].sort();
    renderCard(heroes);
    renderFilter(uniqueMovies);
    setupFilters();
};

initHeroes();
