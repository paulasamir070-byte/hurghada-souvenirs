const categoryOrder = [
  "Boat trips",
  "Sea & reef trips",
  "Desert",
  "Horse & camel rides",
  "Water parks",
  "Wellness",
  "Cultural day trips",
  "Attraction",
];
const categoryParam = new URLSearchParams(window.location.search).get("category");
const categoryNames = [...new Set(window.excursionListings.map((listing) => listing.category))]
  .sort((left, right) => categoryOrder.indexOf(left) - categoryOrder.indexOf(right));
let activeCategory = categoryNames.includes(categoryParam) ? categoryParam : "";
const categoryNav = document.querySelector("#excursion-category-nav");
const excursionGrid = document.querySelector("#excursion-grid");
const searchInput = document.querySelector("#excursion-search");
const title = document.querySelector("#category-title");
const count = document.querySelector("#excursions-count");

function categoryLink(label, category) {
  const button = document.createElement("button");
  button.className = `excursion-category-button${category === activeCategory ? " is-active" : ""}`;
  button.type = "button";
  button.dataset.category = category;
  button.textContent = label;
  button.setAttribute("aria-pressed", String(category === activeCategory));
  return button;
}

function renderCategoryNav() {
  categoryNav.replaceChildren(
    categoryLink("All excursions", ""),
    ...categoryNames.map((category) => {
      const total = window.excursionListings.filter((listing) => listing.category === category).length;
      return categoryLink(`${category} · ${total}`, category);
    }),
  );
}

function renderExcursionCard(listing) {
  const card = document.createElement("article");
  card.className = "product-card product-card--excursion";
  const photo = document.createElement("div");
  photo.className = "product-photo";
  const preview = Array.isArray(listing.photos) ? listing.photos[0] : null;
  const src = preview && typeof preview.src === "string" && /^assets\/trips\/[a-z0-9._-]+$/i.test(preview.src)
    ? preview.src
    : "";
  if (src) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = preview.alt || `${listing.name} excursion photo`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      photo.classList.add("product-photo--placeholder");
      const placeholder = document.createElement("span");
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = "𓇳";
      photo.replaceChildren(placeholder);
    }, { once: true });
    photo.append(image);
  } else {
    photo.classList.add("product-photo--placeholder");
    const placeholder = document.createElement("span");
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = "𓇳";
    photo.append(placeholder);
  }
  card.append(photo);

  const info = document.createElement("div");
  info.className = "product-info";
  const kicker = document.createElement("p");
  kicker.className = "listing-kicker";
  kicker.textContent = listing.category;
  info.append(kicker);

  const heading = document.createElement("div");
  heading.className = "product-info__top";
  const name = document.createElement("h3");
  name.textContent = listing.name;
  heading.append(name);
  info.append(heading);

  const price = document.createElement("p");
  price.className = "price-on-request";
  price.textContent = "Price to confirm";
  info.append(price);

  const detail = document.createElement("p");
  detail.className = "product-info__detail";
  detail.textContent = listing.detail;
  info.append(detail);

  const bottom = document.createElement("div");
  bottom.className = "product-info__bottom";
  const meta = document.createElement("span");
  meta.className = "product-meta";
  meta.textContent = listing.meta;
  bottom.append(meta);
  const detailsLink = document.createElement("a");
  detailsLink.className = "listing-detail-link";
  detailsLink.href = `trip.html?id=${encodeURIComponent(listing.id)}`;
  detailsLink.textContent = "View full program";
  bottom.append(detailsLink);
  info.append(bottom);

  const inquiryLink = document.createElement("a");
  inquiryLink.className = "excursion-inquiry-link";
  inquiryLink.href = `index.html?trip=${encodeURIComponent(listing.id)}#inquiry`;
  inquiryLink.textContent = "Ask about this ↗";
  info.append(inquiryLink);
  card.append(info);
  return card;
}

function renderListings() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = window.excursionListings.filter((listing) => {
    const categoryMatches = !activeCategory || listing.category === activeCategory;
    const searchMatches = `${listing.name} ${listing.detail} ${listing.category} ${listing.meta}`.toLocaleLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });
  excursionGrid.replaceChildren(...filtered.map(renderExcursionCard));
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No excursions match that search. Try another word.";
    excursionGrid.append(empty);
  }
  const categoryCount = activeCategory
    ? window.excursionListings.filter((listing) => listing.category === activeCategory).length
    : window.excursionListings.length;
  count.textContent = `${filtered.length} of ${categoryCount} ${categoryCount === 1 ? "program" : "programs"}`;
  title.textContent = activeCategory || "All excursions";
  searchInput.placeholder = activeCategory ? `Search ${activeCategory.toLocaleLowerCase()}...` : "Search excursions...";
  renderCategoryNav();
}

categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderListings();
  excursionGrid.scrollIntoView({ behavior: "smooth", block: "start" });
});

renderCategoryNav();
renderListings();
searchInput.addEventListener("input", renderListings);
