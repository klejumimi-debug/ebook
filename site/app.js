"use strict";
const offer = window.oferta || {};
function secureUrl(value) {
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; }
  catch { return null; }
}
const deliveryNotes = [];
document.querySelectorAll("[data-product]").forEach(card => {
  const key = card.dataset.product;
  const variant = offer.warianty?.[key] || {};
  const price = variant.cenaPLN;
  const checkout = secureUrl(variant.koszyk);
  const hasPrice = typeof price === "number" && Number.isFinite(price) && price > 0;
  const delivery = typeof variant.dostawa === "string" ? variant.dostawa.trim() : "";
  const button = card.querySelector("[data-checkout]");
  const priceElement = card.querySelector("[data-price]");
  const status = card.querySelector("[data-purchase-status]");
  priceElement.textContent = hasPrice ? new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(price) : "Cena wkrótce";
  if (delivery) {
    card.querySelector("[data-delivery]").textContent = delivery;
    deliveryNotes.push(`${key === "podstawowy" ? "Podstawowy" : "Rozszerzony"}: ${delivery}`);
  }
  if (checkout && hasPrice && delivery) {
    const link = document.createElement("a");
    link.href = checkout; link.className = button.className;
    link.textContent = key === "podstawowy" ? "Kupuję podstawowy" : "Kupuję rozszerzony";
    link.setAttribute("data-checkout", "");
    link.setAttribute("aria-describedby", status.id);
    button.replaceWith(link);
    status.textContent = "Przejdziesz do koszyka na stronie operatora płatności.";
  }
});
if (deliveryNotes.length) document.querySelector("[data-delivery-faq]").textContent = deliveryNotes.join(" ");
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
