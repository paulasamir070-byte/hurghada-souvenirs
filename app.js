const souvenirListings = [
  {
    id: "papyrus-bookmarks",
    category: "souvenir",
    name: "Papyrus bookmarks",
    detail: "Small illustrated keepsakes, easy to slip into a book or suitcase.",
    meta: "Ask about designs and availability",
  },
  {
    id: "papyrus-artwork",
    category: "souvenir",
    name: "Papyrus art, sheets & calendars",
    detail: "Ask about the full papyrus size range, from small keepsakes to larger sheets and wall art.",
    meta: "Full size range · confirm measurements",
  },
  {
    id: "linen-tote-bags",
    category: "souvenir",
    name: "Linen tote bags",
    detail: "Reusable Egypt-themed linen totes in a range of sizes and prints.",
    meta: "Full size range · confirm fabric and dimensions",
  },
  {
    id: "linen-bags-and-pouches",
    category: "souvenir",
    name: "Linen bags & Egyptian-print pouches",
    detail: "Linen bags and zip-pouch styles in a range of sizes. Confirm pouch fabric and exact dimensions before ordering.",
    meta: "Full size range · availability to confirm",
  },
  {
    id: "egyptian-keychains",
    category: "souvenir",
    name: "Egyptian keychains",
    detail: "A range of compact keepsakes, including pyramid and pharaonic designs.",
    meta: "Assorted designs · ask about styles",
  },
  {
    id: "pharaonic-mugs-and-cups",
    category: "souvenir",
    name: "Pharaonic mugs & coffee cups",
    detail: "Egyptian-inspired drinkware; ask about cup styles, sizes and available designs.",
    meta: "Fragile · confirm packing and availability",
  },
];

const listings = [
  ...souvenirListings,
  ...window.excursionListings.map((listing) => ({
    ...listing,
    tripCategory: listing.category,
    category: "excursion",
  })),
];
const businessContact = {
  whatsappNumber: "201285128520",
  whatsappDisplay: "+20 128 512 8520",
  email: "drpaulaattalla@gmail.com",
};

const productGrid = document.querySelector("#product-grid");
const excursionCategories = document.querySelector("#excursion-categories");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const searchInput = document.querySelector("#catalog-search");
const catalogStatus = document.querySelector("#catalog-status");
const itemSelect = document.querySelector("#inquiry-item");
const inquiryForm = document.querySelector("#inquiry-form");
const inquiryResult = document.querySelector("#inquiry-result");
const inquiryMessage = document.querySelector("#inquiry-message");
const copyButton = document.querySelector("#copy-inquiry");
const copyStatus = document.querySelector("#copy-status");
const catalogTitle = document.querySelector("#discover-title");
const catalogIntro = document.querySelector("#catalog-intro");
const stockIdeas = document.querySelector("#stock-ideas");
const discover = document.querySelector("#discover");
const dateField = document.querySelector("#date-field");
const dateInput = dateField.querySelector("input");
const quantityLabel = document.querySelector("#quantity-label");
const quantityInput = inquiryForm.elements.namedItem("quantity");
const pageParams = new URLSearchParams(window.location.search);
const requestedTripId = pageParams.get("trip");
const requestedTrip = listings.find((listing) => listing.id === requestedTripId);
const requestedCategory = pageParams.get("category");
let activeFilter = requestedTrip
  ? requestedTrip.category
  : requestedCategory === "excursion"
    ? "excursion"
    : "souvenir";
let activeTripCategory = "";
const tripCategoryOrder = ["Boat trips", "Sea & reef trips", "Desert", "Horse & camel rides", "Water parks", "Wellness", "Cultural day trips", "Attraction"];

function getTripCategories() {
  return [...new Set(listings
    .filter((listing) => listing.category === "excursion")
    .map((listing) => listing.tripCategory))]
    .sort((left, right) => tripCategoryOrder.indexOf(left) - tripCategoryOrder.indexOf(right));
}

function renderCard(listing) {
  const categoryLabel = listing.category === "souvenir" ? "Souvenir" : "Excursion";
  const article = document.createElement("article");
  article.className = `product-card product-card--${listing.category}`;

  if (listing.category === "excursion") {
    const photo = document.createElement("div");
    photo.className = "product-photo";
    const showPlaceholder = () => {
      photo.classList.add("product-photo--placeholder");
      const mark = document.createElement("span");
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "𓇳";
      photo.replaceChildren(mark);
    };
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
      image.addEventListener("error", showPlaceholder, { once: true });
      photo.append(image);
    } else {
      showPlaceholder();
    }
    article.append(photo);
  }

  const info = document.createElement("div");
  info.className = "product-info";

  if (listing.category === "excursion") {
    const kicker = document.createElement("p");
    kicker.className = "listing-kicker";
    kicker.textContent = listing.tripCategory || categoryLabel;
    info.append(kicker);
  }

  const top = document.createElement("div");
  top.className = "product-info__top";
  const title = document.createElement("h3");
  title.textContent = listing.name;
  top.append(title);
  info.append(top);

  const pricing = document.createElement("p");
  pricing.className = "price-on-request";
  pricing.textContent = listing.category === "excursion"
    ? "Sizes and prices to confirm"
    : "Sizes and prices to confirm";
  info.append(pricing);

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

  if (listing.category === "excursion") {
    const detailsLink = document.createElement("a");
    detailsLink.className = "listing-detail-link";
    detailsLink.href = `trip.html?id=${encodeURIComponent(listing.id)}`;
    detailsLink.textContent = "View full program";
    bottom.append(detailsLink);
  }

  const selectButton = document.createElement("button");
  selectButton.className = "choose-listing";
  selectButton.type = "button";
  selectButton.dataset.selectListing = listing.id;
  selectButton.textContent = "Ask about this ↗";
  bottom.append(selectButton);
  info.append(bottom);
  article.append(info);
  return article;
}

function renderListings() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const isExcursion = activeFilter === "excursion";
  if (isExcursion && !activeTripCategory) {
    const filteredCategories = getTripCategories().filter((category) => category.toLocaleLowerCase().includes(query));
    excursionCategories.replaceChildren(...filteredCategories.map((category) => {
      const count = listings.filter((listing) => listing.category === "excursion" && listing.tripCategory === category).length;
      const button = document.createElement("button");
      button.className = "excursion-category-card";
      button.type = "button";
      button.dataset.tripCategory = category;
      const name = document.createElement("strong");
      name.textContent = category;
      const detail = document.createElement("span");
      detail.textContent = `${count} ${count === 1 ? "program" : "programs"} · Browse here`;
      button.append(name, detail);
      return button;
    }));
    productGrid.hidden = true;
    excursionCategories.hidden = false;
    stockIdeas.hidden = true;
    catalogStatus.textContent = `${filteredCategories.length} excursion ${filteredCategories.length === 1 ? "category" : "categories"} shown.`;
    return;
  }

  productGrid.hidden = false;
  excursionCategories.hidden = true;
  const filtered = listings.filter((listing) => {
    const categoryMatches = listing.category === activeFilter
      && (!isExcursion || listing.tripCategory === activeTripCategory);
    const searchMatches = `${listing.name} ${listing.detail} ${listing.tripCategory || ""} ${listing.meta}`.toLocaleLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });

  if (filtered.length) {
    productGrid.replaceChildren(...filtered.map(renderCard));
  } else {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = isExcursion
      ? "No excursion programs match that search. Try another word."
      : "No souvenir ideas match that search. Try another word.";
    productGrid.replaceChildren(emptyState);
  }
  stockIdeas.hidden = false;
  if (isExcursion) {
    const backButton = document.createElement("button");
    backButton.className = "excursion-category-back";
    backButton.type = "button";
    backButton.dataset.clearTripCategory = "";
    backButton.textContent = "← All excursion categories";
    excursionCategories.replaceChildren(backButton);
    excursionCategories.hidden = false;
    stockIdeas.hidden = true;
    catalogStatus.textContent = `${filtered.length} ${filtered.length === 1 ? "program" : "programs"} in ${activeTripCategory}.`;
  } else {
    catalogStatus.textContent = `${filtered.length} souvenir ${filtered.length === 1 ? "category" : "categories"} shown.`;
  }
}

function populateSelect() {
  const options = listings
    .filter((listing) => listing.category === activeFilter)
    .map((listing) => {
      const category = listing.category === "souvenir" ? "Souvenir" : "Excursion";
      return new Option(`${listing.name} — ${category}`, listing.id);
    });
  itemSelect.replaceChildren(new Option("Choose a listing", ""), ...options);
}

function buildInquiryMessage(formData) {
  const listing = listings.find((item) => item.id === formData.get("item"));
  if (!listing) {
    throw new Error("Choose a listing before preparing your inquiry.");
  }

  const lines = [
    "Hello Paula, I’m interested in this Hurghada listing:",
    listing.name,
    `${listing.category === "excursion" ? "Guests" : "Quantity"}: ${formData.get("quantity") || "1"}`,
    `Name: ${formData.get("name").trim()}`,
    `Preferred contact: ${formData.get("contact").trim()}`,
  ];
  if (listing.category === "excursion") {
    lines.push("Please confirm the current price, availability, schedule, pickup area, inclusions, and any age or safety requirements.");
  } else {
    lines.push("Please confirm the available designs, material, sizes, current price, and collection or delivery options.");
  }
  const date = formData.get("date");
  const note = formData.get("note").trim();
  if (date) lines.push(`Preferred date: ${date}`);
  if (note) lines.push(`Note: ${note}`);
  lines.push("", "I understand this is an inquiry, not a confirmed order or booking. I will pay cash by arrangement; no online payment.");
  return lines.join("\n");
}

function updateShareLinks(message) {
  const encodedMessage = encodeURIComponent(message);
  document.querySelector("#share-whatsapp").href = `https://wa.me/${businessContact.whatsappNumber}?text=${encodedMessage}`;
  document.querySelector("#share-email").href = `mailto:${businessContact.email}?subject=${encodeURIComponent("Hurghada inquiry")}&body=${encodedMessage}`;
}

function configureContactLinks() {
  document.querySelectorAll("[data-contact-whatsapp]").forEach((link) => {
    link.href = `https://wa.me/${businessContact.whatsappNumber}`;
  });
  document.querySelectorAll("[data-contact-email]").forEach((link) => {
    link.href = `mailto:${businessContact.email}`;
  });
  document.querySelectorAll("[data-whatsapp-display]").forEach((link) => {
    link.textContent = `WhatsApp ${businessContact.whatsappDisplay}`;
  });
  document.querySelectorAll("[data-email-display]").forEach((link) => {
    link.textContent = businessContact.email;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.filter);
  });
});

function setCategory(category) {
  if (category !== "souvenir" && category !== "excursion") return;
  if (category !== activeFilter || category !== "excursion") {
    dateInput.value = "";
    quantityInput.value = "1";
  }
  activeFilter = category;
  activeTripCategory = "";
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  catalogTitle.innerHTML = category === "souvenir"
    ? "Bring home<br><em>a little Egypt.</em>"
    : "Explore Hurghada<br><em>your way.</em>";
  catalogIntro.textContent = category === "souvenir"
    ? "Papyrus in a full size range, linen tote bags and pouches, keychains, and pharaonic drinkware. Ask Paula to confirm designs, stock and prices."
    : "Choose a trip category to browse programs here. Open any trip for its full itinerary.";
  searchInput.placeholder = category === "souvenir" ? "Search souvenirs or trip ideas..." : "Search excursion categories...";
  dateField.hidden = category !== "excursion";
  quantityLabel.textContent = category === "souvenir" ? "Quantity" : "Guests";
  populateSelect();
  renderListings();
}

document.querySelectorAll('[data-show-category="souvenir"]').forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.showCategory));
});

document.querySelectorAll('[data-show-category="excursion"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setCategory("excursion");
    discover.scrollIntoView({ behavior: "smooth" });
  });
});

excursionCategories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-trip-category], [data-clear-trip-category]");
  if (!button) return;
  activeTripCategory = button.dataset.tripCategory || "";
  catalogTitle.textContent = activeTripCategory || "Explore Hurghada";
  searchInput.placeholder = activeTripCategory
    ? `Search ${activeTripCategory.toLocaleLowerCase()}...`
    : "Search excursion categories...";
  renderListings();
  productGrid.scrollIntoView({ behavior: "smooth", block: "start" });
});

searchInput.addEventListener("input", renderListings);

discover.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-listing]");
  if (!button) return;
  itemSelect.value = button.dataset.selectListing;
  inquiryResult.hidden = true;
  document.querySelector("#inquiry").scrollIntoView({ behavior: "smooth" });
  itemSelect.focus({ preventScroll: true });
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    inquiryMessage.value = buildInquiryMessage(new FormData(inquiryForm));
    updateShareLinks(inquiryMessage.value);
    inquiryResult.hidden = false;
    copyStatus.textContent = "";
    inquiryResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    copyButton.focus({ preventScroll: true });
  } catch (error) {
    itemSelect.setCustomValidity(error.message);
    itemSelect.reportValidity();
    itemSelect.addEventListener("change", () => itemSelect.setCustomValidity(""), { once: true });
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(inquiryMessage.value);
    copyStatus.textContent = "Copied — you can now paste and send it.";
  } catch {
    inquiryMessage.focus();
    inquiryMessage.select();
    copyStatus.textContent = "Clipboard access isn’t available here. The message is selected so you can copy it manually.";
  }
});

setCategory(activeFilter);
if (requestedTrip) itemSelect.value = requestedTrip.id;
const requestedTripCategory = pageParams.get("tripCategory");
if (!requestedTrip && getTripCategories().includes(requestedTripCategory)) {
  activeFilter = "excursion";
  activeTripCategory = requestedTripCategory;
  catalogTitle.textContent = activeTripCategory;
  searchInput.placeholder = `Search ${activeTripCategory.toLocaleLowerCase()}...`;
  populateSelect();
  renderListings();
}
renderListings();
configureContactLinks();
