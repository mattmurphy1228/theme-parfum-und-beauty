(() => {
  class FilterAndSort extends HTMLElement {
    constructor() {
      super();
      this.selectedFilters = [];
      this.selectedSort = "";
    }

    connectedCallback() {
      this.addEventListener("filterCollectionUpdate", (e) => {
        this.selectedFilters = e.detail;
        this.updateCollection();
      });
      this.sortDropwdown = this.querySelector(".js-sorting-dropdown");

      this.selectedSort = this.sortDropwdown
        .querySelector(".dropdown-head--click")
        .getAttribute("data-sort-option");

      this.sortDropwdown.querySelectorAll("button").forEach((sort) => {
        sort.addEventListener("click", () => {
          this.selectedSort = sort.getAttribute("data-sort-option");
          this.updateCollection();
        });
      });
    }

    updateURL(page) {
      const baseURL = window.location.href.split("?")[0];

      const params = new URLSearchParams(window.location.search);
      const searchQ = params.get("q");

      let addOn = "?";

      if (searchQ) {
        addOn += `q=${searchQ}&`;
      }

      if (this.selectedFilters.length === 0) {
        addOn += `sort_by=${this.selectedSort}`;
      } else {
        addOn += `${this.selectedFilters.join("&")}&sort_by=${this.selectedSort}`;
      }

      if (page !== undefined) {
        addOn += `&page=${page}`;
      }

      const newUrl = `${baseURL}${addOn}`;

      window.history.replaceState({ path: newUrl }, "", newUrl);
      return addOn;
    }

    updateCollection(page) {
      this.querySelector(
        ".loading-spinner__center"
      ).parentElement.classList.remove("hidden");
      const toFetch = this.updateURL(page);
      fetch(`${window.location.pathname}/${toFetch}&section_id=collection-grid`)
        .then((response) => response.text())
        .then((responseText) => {
          const html = new DOMParser().parseFromString(
            responseText,
            "text/html"
          );
          const selectors = [
            ".collection-grid",
            ".collection-display__amount",
            ".js-sorting-dropdown",
          ];
          selectors.forEach((selector) => {
            const targetElement = document.querySelector(selector);
            const sourceElement = html.querySelector(selector);
            if (targetElement && sourceElement) {
              targetElement.replaceWith(sourceElement);
            }
          });
          this.attachListeners();
          const eventFuncScroll = new CustomEvent("functionalScroll", {
            bubbles: true,
            detail: 750,
          });
          window.dispatchEvent(eventFuncScroll);
          this.scrollIntoView({ behavior: "smooth" });

          const lazyImages = document.querySelectorAll(".lazy__img");

          lazyImages.forEach((img) => {
            if (!img.complete) {
              img.addEventListener("load", () => {
                img.classList.remove("lazy__img--loading");
              });
            } else {
              img.classList.remove("lazy__img--loading");
            }
          });
        })
        .catch(() => {});
    }

    attachListeners() {
      this.sortDropwdown = this.querySelector(".js-sorting-dropdown");
      this.sortDropwdown.querySelectorAll("button").forEach((sort) => {
        sort.addEventListener("click", () => {
          this.selectedSort = sort.getAttribute("data-sort-option");
          this.updateCollection();
        });
      });
    }
  }

  if (!customElements.get("filter-and-sort")) {
    customElements.define("filter-and-sort", FilterAndSort);
  }
})();
