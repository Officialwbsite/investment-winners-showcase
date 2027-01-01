const PAGE_SIZE = 12;

const grid = document.querySelector("#winner-grid");
const searchInput = document.querySelector("#search");
const amountFilter = document.querySelector("#amount-filter");
const stateFilter = document.querySelector("#state-filter");
const categoryFilter = document.querySelector("#category-filter");
const countLabel = document.querySelector("#results-count");
const pagination = document.querySelector("#pagination");
const emptyState = document.querySelector("#empty-state");

let winners = [];
let currentPage = 1;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

function makeTag(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function addStateOptions() {
  const states = [...new Set(winners.map((winner) => winner.state))].sort();
  for (const state of states) {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateFilter.append(option);
  }
}

function createCard(winner) {
  const card = makeTag("article", `winner-card${winner.featured ? " winner-card--feature" : ""}`);
  const hue = (winner.design * 137.508 + 118) % 360;
  const lightness = 91 + (winner.design % 5);
  card.style.setProperty("--accent", `hsl(${hue} 24% 43%)`);
  card.style.setProperty("--wash", `hsl(${hue} 32% ${lightness}%)`);

  const top = makeTag("div", "winner-card__top");
  top.append(makeTag("span", "avatar", winner.initials));
  top.append(makeTag("span", "sample-pill", "FICTIONAL SAMPLE"));
  card.append(top);

  card.append(makeTag("h3", "winner-card__name", winner.name));
  const location = makeTag("p", "winner-card__location");
  location.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 6.7c0 3.7-5 7.4-5 7.4S3 10.4 3 6.7a5 5 0 1 1 10 0Z"></path><circle cx="8" cy="6.5" r="1.6"></circle></svg>';
  location.append(document.createTextNode(`${winner.city}, ${winner.state}`));
  card.append(location);

  const prize = makeTag("div", "prize-box");
  prize.append(makeTag("span", "winner-card__label", "Sample award value"));
  prize.append(makeTag("strong", "winner-card__amount", money.format(winner.totalValue)));
  prize.append(makeTag("p", "winner-card__description", winner.description));
  card.append(prize);

  const footer = makeTag("div", "winner-card__footer");
  footer.append(makeTag("span", "", winner.categoryLabel));
  footer.append(makeTag("span", "", `DEMO #${String(winner.id).padStart(4, "0")}`));
  card.append(footer);
  return card;
}

function filteredWinners() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedState = stateFilter.value;
  const selectedCategory = categoryFilter.value;
  const [minAmount, maxAmount] = amountFilter.value === "all"
    ? [0, Infinity]
    : amountFilter.value.split("-").map(Number).map((amount) => amount * 1000);

  return winners.filter((winner) => {
    const matchesText = !query || `${winner.name} ${winner.state} ${winner.city}`.toLocaleLowerCase().includes(query);
    const matchesState = selectedState === "all" || winner.state === selectedState;
    const matchesCategory = selectedCategory === "all" || winner.category === selectedCategory;
    const matchesAmount = winner.totalValue >= minAmount && winner.totalValue <= maxAmount;
    return matchesText && matchesState && matchesCategory && matchesAmount;
  });
}

function pageButton(label, page, options = {}) {
  const button = makeTag("button", "page-button", label);
  button.type = "button";
  button.disabled = Boolean(options.disabled);
  if (options.current) button.setAttribute("aria-current", "page");
  button.setAttribute("aria-label", options.ariaLabel || `Page ${page}`);
  button.addEventListener("click", () => {
    currentPage = page;
    render();
    document.querySelector("#winners").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  return button;
}

function renderPagination(totalPages) {
  pagination.replaceChildren();
  if (totalPages <= 1) return;

  pagination.append(pageButton("‹", Math.max(1, currentPage - 1), {
    disabled: currentPage === 1,
    ariaLabel: "Previous page"
  }));
  const visible = new Set([1, totalPages]);
  for (let page = Math.max(1, currentPage - 1); page <= Math.min(totalPages, currentPage + 1); page += 1) visible.add(page);
  let previous = 0;
  for (const page of [...visible].sort((a, b) => a - b)) {
    if (previous && page - previous > 1) pagination.append(makeTag("span", "page-ellipsis", "…"));
    pagination.append(pageButton(String(page), page, { current: page === currentPage }));
    previous = page;
  }
  pagination.append(pageButton("›", Math.min(totalPages, currentPage + 1), {
    disabled: currentPage === totalPages,
    ariaLabel: "Next page"
  }));
}

function render() {
  const filtered = filteredWinners();
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  currentPage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  grid.replaceChildren(...pageItems.map(createCard));
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
  countLabel.replaceChildren();
  if (filtered.length) {
    countLabel.append(document.createTextNode("Showing "));
    countLabel.append(makeTag("strong", "", `${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(currentPage * PAGE_SIZE, filtered.length)}`));
    countLabel.append(document.createTextNode(` of ${filtered.length.toLocaleString()} fictional profiles`));
  } else {
    countLabel.textContent = "0 fictional profiles match";
  }
  renderPagination(totalPages);
}

function resetFilters() {
  searchInput.value = "";
  amountFilter.value = "all";
  stateFilter.value = "all";
  categoryFilter.value = "all";
  currentPage = 1;
  render();
}

for (const filter of [searchInput, amountFilter, stateFilter, categoryFilter]) {
  filter.addEventListener(filter === searchInput ? "input" : "change", () => {
    currentPage = 1;
    render();
  });
}
document.querySelector("#reset-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);

fetch("./data/winners.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load sample profiles (${response.status}).`);
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data) || data.length !== 1000) throw new Error("Sample data must contain exactly 1,000 fictional profiles.");
    winners = data;
    addStateOptions();
    render();
  })
  .catch((error) => {
    countLabel.textContent = "Sample profiles could not be loaded. Please run this site through a local web server.";
    console.error(error);
  });
