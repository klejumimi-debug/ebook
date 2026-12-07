"use strict";
const offer = window.oferta || {};
function secureUrl(value) {
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; }
  catch { return null; }
}
const productInfo = {
  podstawowy: { name: "Podstawowy", pages: 26, includes: ["Pełny program 14 dni", "Karta startowa i miejsca na zapiski", "Podsumowanie i instrukcja obsługi"] },
  rozszerzony: { name: "Rozszerzony", pages: 52, includes: ["Cała wersja podstawowa", "5 wypełnionych przykładów projektów", "15 kart do wielokrotnego użycia"] },
};
const money = value => new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(value);
function getProduct(key) {
  if (!Object.hasOwn(productInfo, key)) return null;
  const variant = offer.warianty?.[key] || {};
  const price = variant.cenaPLN;
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) return null;
  return { ...productInfo[key], key, price: Math.round(price * 100) / 100, checkout: secureUrl(variant.koszyk), delivery: typeof variant.dostawa === "string" ? variant.dostawa.trim() : "" };
}
const deliveryNotes = [];
document.querySelectorAll("[data-product]").forEach(card => {
  const key = card.dataset.product;
  const product = getProduct(key);
  const button = card.querySelector("[data-add-to-cart]");
  card.querySelector("[data-price]").textContent = product ? money(product.price) : "Cena wkrótce";
  button.disabled = !product;
  if (!product) {
    button.textContent = "Cena wkrótce";
    card.querySelector("[data-purchase-status]").textContent = "Ten wariant nie jest jeszcze dostępny.";
  }
  if (product?.delivery) {
    card.querySelector("[data-delivery]").textContent = product.delivery;
    deliveryNotes.push(`${product.name}: ${product.delivery}`);
  }
});
if (deliveryNotes.length) document.querySelector("[data-delivery-faq]").textContent = deliveryNotes.join(" ");

const cartDialog = document.querySelector("#cart-dialog");
const storageKey = "dzisiaj-zaczynam-cart-v1";
let selectedVariant = null;
let cartOpener = null;
function syncBodyLock() { document.body.style.overflow = document.querySelector("dialog[open]") ? "hidden" : ""; }
function readCart(value) {
  try { const saved = JSON.parse(value); return saved && typeof saved.variant === "string" && getProduct(saved.variant) ? saved.variant : null; }
  catch { return null; }
}
try { selectedVariant = readCart(localStorage.getItem(storageKey)); } catch { /* The cart also works without storage access. */ }
function saveCart() {
  try {
    if (selectedVariant) localStorage.setItem(storageKey, JSON.stringify({ variant: selectedVariant }));
    else localStorage.removeItem(storageKey);
  } catch { /* Keep the current in-memory selection. */ }
}
function renderCart() {
  const product = getProduct(selectedVariant);
  const hasProduct = Boolean(product);
  document.querySelectorAll("[data-cart-count]").forEach(el => { el.textContent = hasProduct ? "1" : "0"; });
  document.querySelectorAll("[data-open-cart]").forEach(el => { el.setAttribute("aria-label", `Otwórz koszyk, ${hasProduct ? "1 produkt" : "0 produktów"}`); });
  cartDialog.querySelector("[data-cart-empty]").hidden = hasProduct;
  cartDialog.querySelector("[data-cart-filled]").hidden = !hasProduct;
  cartDialog.querySelector("[data-cart-footer]").hidden = !hasProduct;
  const pay = cartDialog.querySelector("[data-cart-pay]");
  const payDisabled = cartDialog.querySelector("[data-cart-pay-disabled]");
  pay.hidden = true; pay.removeAttribute("href"); payDisabled.hidden = false;
  if (!product) return;
  cartDialog.querySelector("[data-cart-description]").textContent = `${product.name} · ${product.pages} stron · 1 egzemplarz`;
  cartDialog.querySelector("[data-cart-item-price]").textContent = money(product.price);
  cartDialog.querySelector("[data-cart-total]").textContent = money(product.price);
  const select = cartDialog.querySelector("[data-cart-variant]");
  for (const option of select.options) {
    const optionProduct = getProduct(option.value);
    option.disabled = !optionProduct;
    option.textContent = optionProduct ? `${optionProduct.name} · ${optionProduct.pages} stron · ${money(optionProduct.price)}` : `${productInfo[option.value].name} · niedostępny`;
  }
  select.value = product.key;
  const includes = cartDialog.querySelector("[data-cart-includes]"); includes.replaceChildren();
  for (const text of product.includes) { const li = document.createElement("li"); li.textContent = text; includes.append(li); }
  cartDialog.querySelector("[data-cart-delivery]").textContent = product.delivery;
  const ready = Boolean(product.checkout && product.delivery);
  if (ready) { pay.href = product.checkout; pay.hidden = false; payDisabled.hidden = true; }
  cartDialog.querySelector("#cart-payment-status").textContent = ready ? "W kolejnym kroku przejdziesz do operatora płatności dla wybranej wersji." : "Płatność dla tej wersji nie jest jeszcze dostępna. Możesz zachować ją w koszyku i wrócić później.";
}
function cartNotice(message = "") {
  const notice = cartDialog.querySelector("[data-cart-notice]"); notice.textContent = message; notice.hidden = !message;
}
function openCart(opener, message = "") {
  cartOpener = opener || document.activeElement; renderCart(); cartNotice(message);
  if (!cartDialog.open) cartDialog.showModal();
  syncBodyLock();
}
document.querySelectorAll("[data-open-cart]").forEach(button => button.addEventListener("click", () => openCart(button)));
document.querySelectorAll("[data-add-to-cart]").forEach(button => button.addEventListener("click", () => {
  const key = button.dataset.addToCart;
  const product = getProduct(key); if (!product) return;
  const previous = selectedVariant;
  selectedVariant = key; saveCart();
  const message = previous === key ? "Ta wersja jest już w Twoim koszyku." : previous ? `Zmieniono wersję na ${product.name.toLowerCase()}. W koszyku jest jeden wybrany wariant.` : `Dodano wersję ${key === "podstawowy" ? "podstawową" : "rozszerzoną"} do koszyka.`;
  openCart(button, message);
}));
cartDialog.querySelector("[data-cart-variant]").addEventListener("change", event => {
  if (!getProduct(event.target.value)) return;
  selectedVariant = event.target.value; saveCart(); renderCart(); cartNotice("Zmieniono wersję. Podsumowanie i płatność dotyczą teraz wybranego wariantu.");
});
cartDialog.querySelector("[data-remove-cart]").addEventListener("click", () => {
  selectedVariant = null; saveCart(); renderCart(); cartNotice("Usunięto produkt z koszyka.");
  cartDialog.querySelector("[data-continue-shopping]").focus();
});
cartDialog.querySelector("[data-close-cart]").addEventListener("click", () => cartDialog.close());
cartDialog.querySelector("[data-continue-shopping]").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("close", () => { syncBodyLock(); cartOpener?.focus({ preventScroll: true }); });
cartDialog.addEventListener("keydown", event => {
  if (event.key !== "Tab") return;
  const controls = [...cartDialog.querySelectorAll('button:not([disabled]), a[href], select:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(el => el.getClientRects().length);
  if (!controls.length) return;
  const first = controls[0], last = controls[controls.length - 1];
  if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) {
    event.preventDefault(); last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) {
    event.preventDefault(); first.focus();
  }
});
cartDialog.addEventListener("click", event => {
  if (event.target !== cartDialog) return;
  const rect = cartDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) cartDialog.close();
});
window.addEventListener("storage", event => {
  if (event.key !== storageKey && event.key !== null) return;
  selectedVariant = readCart(event.key === null ? null : event.newValue); renderCart();
  if (cartDialog.open) cartNotice("Koszyk został zaktualizowany w innej karcie.");
});
renderCart();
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
    dialog.showModal(); syncBodyLock();
    dialog.scrollTop = 0;
  });
});
dialog.addEventListener("close", () => { syncBodyLock(); lastPreview?.focus({ preventScroll: true }); });
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
