const films = {
    django_unchained: {
        title: "Django Unchained",
        poster: "assets/images/django_unchained.jpg",
        date: "December 25, 2012",
        info: "Django, a freed slave, partners with bounty hunter Dr. King Schultz to rescue his wife from a ruthless plantation owner. As they navigate betrayal and violence, they confront the horrors of slavery and justice in the Old South. This action-packed film explores themes of freedom, revenge, and morality.",
        actors: ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio", "Kerry Washington", "Samuel L. Jackson"]
    },
    interstellar: {
        title: "Interstellar",
        poster: "assets/images/interstellar.jpg",
        date: "November 7, 2014",
        info: "With Earth on the brink of collapse, a team of astronauts, led by Cooper, journey through a wormhole to find a new habitable planet. Along the way, they face time dilation, black holes, and the emotional weight of saving humanity, exploring the power of love and sacrifice.",
        actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine", "Bill Irwin"]
    },
    the_dark_knight: {
        title: "The Dark Knight",
        poster: "assets/images/the_dark_knight.jpg",
        date: "July 18, 2008",
        info: "Batman faces his greatest challenge when the Joker, a criminal mastermind, threatens Gotham City with chaos. As Batman battles the Joker, he confronts his own moral dilemmas, questioning the cost of justice and the limits of heroism in a city driven to the edge.",
        actors: ["Christian Bale", "Michael Caine", "Heath Ledger", "Gary Oldman", "Aaron Eckhart"]
    }
};

const filmListItems = document.querySelectorAll('#film-list li');

filmListItems.forEach(item => {
    item.addEventListener('click', function() {
        filmListItems.forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
    });
});

function showFilmDetails(filmKey) {
    const film = films[filmKey];

    document.getElementById("film-title").textContent = film.title;
    document.getElementById("film-poster").src = film.poster;
    document.getElementById("film-poster").style.display = "block";
    document.getElementById("film-date").textContent = film.date;
    document.getElementById("film-info").textContent = film.info;

    const actorContainer = document.getElementById("film-actors");
    actorContainer.innerHTML = "";
    film.actors.forEach(actor => {
        const actorDiv = document.createElement("div");
        actorDiv.classList.add("actor");
        actorDiv.textContent = actor;
        actorContainer.appendChild(actorDiv);
    });
}
