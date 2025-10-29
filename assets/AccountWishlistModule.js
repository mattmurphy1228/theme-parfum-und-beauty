/* eslint-disable no-alert */
/* eslint-disable no-restricted-globals */
(() => {
  class CustomerWishlist extends HTMLElement {
    constructor() {
      super();
      this.closer = this.querySelector(".js-wishlist-closer");
      this.accountPage = document.querySelector(".js-customer-account-page");
    }

    connectedCallback() {
      this.closer.addEventListener("click", () => {
        const drawer = document.querySelector("customer-account-navigation");
        this.accountPage.style.maxHeight = `${drawer.scrollHeight}px`;
        drawer.classList.add("isVisible");
      });

      const observerOptions = {
        childList: true,
        subtree: true,
      };

      const customerNavigation = document.querySelector(
        "customer-account-navigation"
      );

      const observer = new MutationObserver(() => {
        if (
          window.getComputedStyle(customerNavigation).position === "absolute"
        ) {
          this.accountPage.style.maxHeight = `${this.scrollHeight}px`;
        }
      });

      observer.observe(this, observerOptions);
    }
  }

  if (!customElements.get("customer-wishlist")) {
    customElements.define("customer-wishlist", CustomerWishlist);
  }
})();
