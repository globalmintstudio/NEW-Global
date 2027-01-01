const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const search = document.getElementById("sectorSearch");
const cards = Array.from(document.querySelectorAll(".sector-card"));
const noResults = document.getElementById("noResults");

if (search) {
  search.addEventListener("input", () => {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const match = (card.dataset.sector + " " + card.textContent).toLowerCase().includes(term);
      card.hidden = !match;
      if (match) visible += 1;
    });
    noResults.hidden = visible !== 0;
  });
}

const form = document.getElementById("updatesForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.getElementById("formMessage");
    message.textContent = "Thank you for your interest. This preview form is not connected to a mailing list yet.";
    message.setAttribute("role", "status");
    form.reset();
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();