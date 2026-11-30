
// Filtres, cercador i càrrega progressiva de la col·lecció

const buttons = document.querySelectorAll(".filter-button");
const cards = document.querySelectorAll(".object-card");
const searchInput = document.querySelector("#object-search");
const resultsMessage = document.querySelector("#search-results");
const loadMoreButton = document.querySelector("#load-more");

let activeFilter = "tots";
let visibleLimit = 12;
const itemsPerPage = 12;

// Calcular els números dels filtres
buttons.forEach((button) => {
  const filter = button.dataset.filter;
  const total = filter === "tots"
    ? cards.length
    : [...cards].filter((card) => card.dataset.category === filter).length;

  button.textContent = `${button.dataset.label} (${total})`;
});

// Actualitzar els objectes visibles
function updateCollection() {
  const searchTerm = searchInput.value
    .trim()
    .toLocaleLowerCase("ca");

  const matchingCards = [...cards].filter((card) => {
    const matchesCategory =
      activeFilter === "tots" ||
      card.dataset.category === activeFilter;

    const matchesSearch =
      card.textContent.toLocaleLowerCase("ca").includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  // Mostrar només els objectes dins del límit actual
  cards.forEach((card) => {
    const index = matchingCards.indexOf(card);
    card.hidden = index === -1 || index >= visibleLimit;
  });

  // Mostrar o amagar el botó de carregar més
  loadMoreButton.hidden = matchingCards.length <= visibleLimit;

  // Missatge de resultats
  if (searchTerm || activeFilter !== "tots") {
    resultsMessage.textContent =
      `Es mostren ${Math.min(visibleLimit, matchingCards.length)} de ${matchingCards.length} objectes.`;
  } else {
    resultsMessage.textContent = "";
  }
}

// Clic als filtres
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    visibleLimit = itemsPerPage;

    buttons.forEach((b) => {
      const isActive = b === button;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });

    updateCollection();
  });
});

// Cerca
searchInput.addEventListener("input", () => {
  visibleLimit = itemsPerPage;
  updateCollection();
});

// Carregar més objectes
loadMoreButton.addEventListener("click", () => {
  visibleLimit += itemsPerPage;
  updateCollection();
});

// Inicialitzar
updateCollection();


// Desplegar i recollir la història del poble

const villageToggle = document.querySelector("#village-toggle");
const villageExtra = document.querySelector("#village-extra");

villageToggle.addEventListener("click", () => {
  const isExpanded =
    villageToggle.getAttribute("aria-expanded") === "true";

  villageToggle.setAttribute("aria-expanded", String(!isExpanded));
  villageExtra.hidden = isExpanded;

  villageToggle.innerHTML = isExpanded
    ? 'Llegir la història completa <span aria-hidden="true">↓</span>'
    : 'Tancar la història <span aria-hidden="true">↑</span>';
});

