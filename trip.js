const listings = Array.isArray(window.excursionListings) ? window.excursionListings : [];
const params = new URLSearchParams(window.location.search);
const trip = listings.find((listing) => listing.id === params.get("id"));
const detail = document.querySelector("#trip-detail");
const notFound = document.querySelector("#trip-not-found");

function addFact(label, value) {
  if (!value) return;
  const term = document.createElement("dt");
  term.textContent = label;
  const description = document.createElement("dd");
  description.textContent = value;
  document.querySelector("#trip-facts").append(term, description);
}

function renderItinerary(items) {
  const list = document.querySelector("#trip-itinerary-list");
  (items.length ? items : ["Ask Paula to confirm the current program details."]).forEach((item) => {
    const row = document.createElement("li");
    row.textContent = item;
    list.append(row);
  });
}

function safeLocalImage(src) {
  return typeof src === "string" && /^assets\/trips\/[a-z0-9._-]+$/i.test(src)
    ? src
    : "";
}

function renderGallery(photos) {
  if (!Array.isArray(photos) || !photos.length) return;
  const gallery = document.querySelector("#trip-gallery");
  photos.forEach((photo, index) => {
    const src = safeLocalImage(photo.src);
    if (!src) return;
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = src;
    image.alt = photo.alt || `${trip.name} — trip photo ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => figure.remove(), { once: true });
    figure.append(image);
    gallery.append(figure);
  });
  document.querySelector("#trip-gallery-section").hidden = gallery.childElementCount === 0;
}

if (!trip) {
  notFound.hidden = false;
  document.title = "Excursion not found | Red Sea Keepsakes";
} else {
  detail.hidden = false;
  document.title = `${trip.name} | Hurghada excursions`;
  document.querySelector('meta[name="description"]').content =
    `${trip.name} in Hurghada: review the supplied itinerary and ask Paula to confirm current details. No online payment.`;
  document.querySelector("#trip-category").textContent = trip.category;
  document.querySelector(".trip-back-link").href = `index.html?category=excursion&tripCategory=${encodeURIComponent(trip.category)}#discover`;
  document.querySelector("#trip-name").textContent = trip.name;
  document.querySelector("#trip-summary").textContent = trip.detail;
  document.querySelector("#trip-meta").textContent = trip.meta;
  renderItinerary(trip.itinerary);
  addFact("Schedule", trip.schedule);
  addFact("Transfers", trip.transfers);
  addFact("Guest and safety notes", trip.guestNotes);
  addFact("Cancellation terms", trip.cancellation);

  if (Array.isArray(trip.photos) && trip.photos.length && safeLocalImage(trip.photos[0].src)) {
    const cover = document.querySelector("#trip-cover");
    const coverImage = document.querySelector("#trip-cover-image");
    cover.hidden = false;
    coverImage.src = safeLocalImage(trip.photos[0].src);
    coverImage.alt = trip.photos[0].alt || `${trip.name} trip cover photo`;
    coverImage.fetchPriority = "high";
    document.querySelector("#trip-cover-caption").textContent = trip.photos[0].caption || "Photo from the supplied trip album";
    coverImage.addEventListener("error", () => {
      cover.hidden = true;
      document.querySelector("#trip-cover-placeholder").hidden = false;
    }, { once: true });
  } else {
    document.querySelector("#trip-cover-placeholder").hidden = false;
  }

  renderGallery(trip.photos.slice(1));

  const inquiryUrl = `index.html?trip=${encodeURIComponent(trip.id)}#inquiry`;
  document.querySelector("#trip-inquiry").href = inquiryUrl;
  document.querySelector("#trip-inquiry-bottom").href = inquiryUrl;
}
