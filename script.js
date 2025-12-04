import { cards } from "./data.js";

const mainBody = document.querySelector(".main__body");
const navItems = document.querySelectorAll(".nav__bar-item");
const searchInput = document.querySelector(".search__input");
const loadMoreButton = document.querySelector(".button");

let currentFilter = "All";
let currentSearch = "";
let visibleCardsCount = 9;
const CARDS_PER_LOAD = 8;

function filterCards() {
   let filtered = cards;

   if (currentFilter !== "All") {
      filtered = filtered.filter((card) => card.role === currentFilter);
   }

   if (currentSearch.trim() !== "") {
      const searchTerm = currentSearch.toLowerCase();
      filtered = filtered.filter(
         (card) =>
            card.vocation.toLowerCase().includes(searchTerm) ||
            card.speaker.toLowerCase().includes(searchTerm) ||
            card.role.toLowerCase().includes(searchTerm)
      );
   }

   return filtered;
}

function renderItemsCard() {
   const filteredCards = filterCards();

   if (currentFilter !== "All" || currentSearch.trim() !== "") {
      visibleCardsCount = 9;
   }

   const cardsToShow = filteredCards.slice(0, visibleCardsCount);

   mainBody.innerHTML = "";

   if (filteredCards.length === 0) {
      mainBody.innerHTML = `
      <div class="no-results">
        <p>No courses found. Try a different search or category.</p>
      </div>
    `;
      loadMoreButton.style.display = "none";
      return;
   }

   cardsToShow.forEach((card) => {
      const item = document.createElement("div");
      item.classList.add("items__card");

      const roleColorClass = getRoleColorClass(card.role);

      item.innerHTML = `
      <div class="card__image">
        <img src="./assets/pictures/${card.image}" alt="${card.vocation}" loading="lazy">
      </div>
      <div class="card__content">
        <span class="card__role ${roleColorClass}">${card.role}</span>
        <h3 class="card__title">${card.vocation}</h3>
         <div class="card__info">
            <p class="card__price">${card.price}</p>
            <p class="card__speaker">${card.speaker}</p>
         </div>
      </div>
    `;

      mainBody.appendChild(item);
   });

   updateLoadMoreButton(filteredCards.length);
}

function updateLoadMoreButton(totalFilteredCards) {
   if (visibleCardsCount >= totalFilteredCards) {
      loadMoreButton.style.display = "none";
   } else {
      loadMoreButton.style.display = "flex";
   }
}

function loadMoreCards() {
   visibleCardsCount += CARDS_PER_LOAD;
   renderItemsCard();

   setTimeout(() => {
      const lastCard = document.querySelector(".items__card:last-child");
      if (lastCard) {
         lastCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
   }, 100);
}

function getRoleColorClass(role) {
   switch (role) {
      case "Marketing":
         return "role-marketing";
      case "Management":
         return "role-management";
      case "HR & Recruting":
         return "role-hr-recruiting";
      case "Design":
         return "role-design";
      case "Development":
         return "role-development";
      default:
         return "role-default";
   }
}

function handleNavClick(event) {
   const clickedItem = event.currentTarget;
   const filter = clickedItem.dataset.filter;

   currentFilter = filter;
   visibleCardsCount = 9;
   navItems.forEach((item) => item.classList.remove("active"));
   clickedItem.classList.add("active");

   renderItemsCard();
}

function handleSearch(event) {
   currentSearch = event.target.value;
   visibleCardsCount = 9;
   renderItemsCard();
}

function initCategoryCounters() {
   navItems.forEach((item) => {
      const filter = item.dataset.filter;

      if (filter === "All") {
         const countElement = item.querySelector(".category-count");
         if (countElement) {
            countElement.textContent = cards.length;
         }
      } else {
         const count = cards.filter((card) => card.role === filter).length;
         const countElement = item.querySelector(".category-count");
         if (countElement) {
            countElement.textContent = count;
         }
      }
   });
}

document.addEventListener("DOMContentLoaded", () => {
   navItems.forEach((item) => {
      item.addEventListener("click", handleNavClick);
   });

   if (searchInput) {
      let searchTimeout;
      searchInput.addEventListener("input", (e) => {
         clearTimeout(searchTimeout);
         searchTimeout = setTimeout(() => {
            handleSearch(e);
         }, 300);
      });
   }

   if (loadMoreButton) {
      loadMoreButton.addEventListener("click", loadMoreCards);
   }

   initCategoryCounters();
   renderItemsCard();
});
