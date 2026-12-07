"use strict";
const offer = window.oferta || {};
function secureUrl(value) {
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; }
  catch { return null; }
}
const price = offer.cenaPLN;
const checkout = secureUrl(offer.koszyk);
const hasPrice = typeof price === "number" && Number.isFinite(price) && price > 0;
const delivery = typeof offer.dostawa === "string" ? offer.dostawa.trim() : "";
if (hasPrice) document.querySelector("[data-price]").textContent = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(price);
if (delivery) {
  document.querySelector("[data-delivery]").textContent = delivery;
  document.querySelector("[data-delivery-faq]").textContent = delivery;
}
if (checkout && hasPrice && delivery) {
  const button = document.querySelector("[data-checkout]");
  const link = document.createElement("a");
  link.href = checkout; link.className = button.className;
  link.textContent = "Kupuję e-book";
  link.setAttribute("data-checkout", "");
  link.setAttribute("aria-describedby", "purchase-status");
  button.replaceWith(link);
  document.querySelector("#purchase-status").textContent = "Przejdziesz do koszyka na stronie operatora płatności.";
}
const sellerInfo = document.querySelector("[data-seller-info]");
for (const [key, selector] of [["sprzedawca", "[data-seller]"], ["kontakt", "[data-contact]"]]) {
  if (typeof offer[key] === "string" && offer[key].trim()) {
    document.querySelector(selector).textContent = offer[key]; sellerInfo.hidden = false;
  }
}
const legal = document.querySelector("[data-legal]");
for (const [key, label] of [["regulamin", "Regulamin"], ["prywatnosc", "Polityka prywatności"], ["prawaKonsumenta", "Prawa konsumenta"]]) {
  const url = secureUrl(offer[key]); if (!url) continue;
  const link = document.createElement("a"); link.href = url; link.textContent = label;
  legal.append(link); sellerInfo.hidden = false;
}
const dialog = document.querySelector("#preview-dialog");
let lastPreview = null;
document.querySelectorAll("[data-preview]").forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== "function") return;
    event.preventDefault(); lastPreview = link;
    const image = document.querySelector("#preview-image");
    image.src = link.href; image.alt = link.dataset.caption;
    document.querySelector("#preview-caption").textContent = link.dataset.caption;
    dialog.showModal(); document.body.style.overflow = "hidden";
    dialog.scrollTop = 0;
  });
});
dialog.addEventListener("close", () => { document.body.style.overflow = ""; lastPreview?.focus({ preventScroll: true }); });
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
