const offer = window.oferta;

function secureUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const price = offer.cenaPLN;
const checkout = secureUrl(offer.koszyk);
const hasPrice = Number.isFinite(price) && price > 0;
const purchaseButton = document.querySelector("[data-checkout]");
const purchaseStatus = document.querySelector("#purchase-status");
const demoDialog = document.querySelector("#demo-dialog");

if (hasPrice) {
  const format = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });
  document.querySelector("[data-price]").textContent = format.format(price);
}

if (offer.dostawa) {
  document.querySelectorAll("[data-delivery]").forEach((element) => {
    element.textContent = offer.dostawa;
  });
}

if (checkout && hasPrice && offer.dostawa.trim()) {
  const purchaseLink = document.createElement("a");
  purchaseLink.href = checkout;
  purchaseLink.className = purchaseButton.className;
  purchaseLink.innerHTML = purchaseButton.innerHTML;
  purchaseButton.replaceWith(purchaseLink);
  document.querySelector("[data-hero-checkout]").href = checkout;
  purchaseStatus.textContent = "Płatność na stronie operatora koszyka";
  document.querySelector("[data-demo]").hidden = true;
} else {
  purchaseButton.addEventListener("click", () => demoDialog.showModal());
}

const infoLinks = new Set(["regulamin", "prywatnosc", "prawaKonsumenta"]);
document.querySelectorAll("[data-info]").forEach((element) => {
  const key = element.dataset.info;
  if (!offer[key]) return;
  if (!infoLinks.has(key)) {
    element.textContent = offer[key];
    return;
  }

  const url = secureUrl(offer[key]);
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = "Zobacz dokument";
  element.replaceChildren(link);
});

const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
if (motionPreference.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(
    ".benefits > div, .problem > *, .content > h2, .preview h2, .card, .sample, .offer, .faq > *",
  ).forEach((element) => observer.observe(element));
}
