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

const featuredExcursionId = "orange-island-snacks";
const listings = [
  ...souvenirListings,
  ...window.excursionListings.map((listing) => ({
    ...listing,
    category: "excursion",
  })),
];
const businessContact = {
  whatsappNumber: "201285128520",
  whatsappDisplay: "+20 128 512 8520",
  email: "drpaulaattalla@gmail.com",
};

const productGrid = document.querySelector("#product-grid");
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
const excursionSuggestions = document.querySelector("#excursion-suggestions");
const excursionSuggestionsList = document.querySelector("#excursion-suggestions-list");
const excursionDisclaimer = document.querySelector("#excursion-disclaimer");
const dateField = document.querySelector("#date-field");
const dateInput = dateField.querySelector("input");
const quantityLabel = document.querySelector("#quantity-label");
const quantityInput = inquiryForm.elements.namedItem("quantity");
let activeFilter = "souvenir";

function renderCard(listing) {
  const categoryLabel = listing.category === "souvenir" ? "Souvenir" : "Excursion";
  const listingType = listing.category === "excursion"
    ? `<p class="listing-kicker">${listing.id === featuredExcursionId ? "Featured island-day idea" : categoryLabel}</p>`
    : "";
  const pricing = listing.category === "excursion"
    ? `<p class="price-on-request">Ask Paula for the current price</p>`
    : `<p class="price-on-request">Ask about sizes and current price</p>`;
  return `
    <article class="product-card product-card--${listing.category}">
      <div class="product-info">
        ${listingType}
        <div class="product-info__top">
          <h3>${listing.name}</h3>
        </div>
        ${pricing}
        <p class="product-info__detail">${listing.detail}</p>
        <div class="product-info__bottom">
          <span class="product-meta">${listing.meta}</span>
          <button class="choose-listing" type="button" data-select-listing="${listing.id}">Ask about this <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`;
}

function renderListings() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = listings.filter((listing) => {
    const categoryMatches = listing.category === activeFilter;
    const searchMatches = `${listing.name} ${listing.detail} ${listing.category} ${listing.meta}`.toLocaleLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });

  if (activeFilter === "excursion") {
    const featured = filtered.find((listing) => listing.id === featuredExcursionId);
    const suggestions = filtered.filter((listing) => listing.id !== featuredExcursionId);
    productGrid.innerHTML = featured
      ? renderCard(featured)
      : `<p class="empty-state">No featured trip matches that search. Open the suggestions below to explore other ideas.</p>`;
    excursionSuggestionsList.innerHTML = suggestions.map((listing) => `
      <button class="excursion-suggestion" type="button" data-select-listing="${listing.id}">
        <strong>${listing.name}</strong><span>${listing.detail}</span>
      </button>`).join("");
    excursionSuggestions.querySelector("summary").textContent = `More trip suggestions (${suggestions.length})`;
    excursionSuggestions.hidden = false;
    stockIdeas.hidden = true;
    excursionDisclaimer.hidden = false;
    catalogStatus.textContent = `${featured ? "1 featured trip" : "No featured trip"} and ${suggestions.length} suggestions shown.`;
    return;
  }

  productGrid.innerHTML = filtered.length
    ? filtered.map(renderCard).join("")
    : `<p class="empty-state">No souvenir ideas match that search. Try another word.</p>`;
  excursionSuggestions.hidden = true;
  stockIdeas.hidden = false;
  excursionDisclaimer.hidden = true;
  catalogStatus.textContent = `${filtered.length} souvenir ${filtered.length === 1 ? "category" : "categories"} shown.`;
}

function populateSelect() {
  const options = listings.filter((listing) => listing.category === activeFilter).map((listing) => {
    const category = listing.category === "souvenir" ? "Souvenir" : "Excursion";
    return `<option value="${listing.id}">${listing.name} — ${category}</option>`;
  });
  itemSelect.replaceChildren(new Option("Choose a listing", ""));
  itemSelect.insertAdjacentHTML("beforeend", options.join(""));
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
  if (category !== activeFilter) {
    dateInput.value = "";
    quantityInput.value = "1";
  }
  activeFilter = category;
  discover.classList.toggle("discover--excursions", category === "excursion");
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  catalogTitle.innerHTML = category === "souvenir"
    ? "Bring home<br><em>a little Egypt.</em>"
    : "A Red Sea day<br><em>by request.</em>";
  catalogIntro.textContent = category === "souvenir"
    ? "Papyrus in a full size range, linen tote bags and pouches, keychains, and pharaonic drinkware. Ask Paula to confirm designs, stock and prices."
    : "Island-and-snorkelling days are a Hurghada highlight. One matching trip is featured; the rest stay as quieter suggestions below.";
  dateField.hidden = category !== "excursion";
  quantityLabel.textContent = category === "souvenir" ? "Quantity" : "Guests";
  populateSelect();
  renderListings();
}

document.querySelectorAll("[data-show-category]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.showCategory));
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
renderListings();
configureContactLinks();
