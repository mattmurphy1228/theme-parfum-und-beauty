/* eslint-disable no-undef */
(() => {
  class CustomerAccountNavigation extends HTMLElement {
    constructor() {
      super();
      this.ordersBtn = this.querySelector(".js-orders-opener");
      this.addressBtn = this.querySelector(".js-address-opener");
      this.wishlistBtn = this.querySelector(".js-wishlist-opener");
      this.loadOverlay = document.querySelector(".js-load-overlay");
      this.currentActive = this.addressBtn;

      this.firstLoad = true;

      this.accountPage = document.querySelector(".js-customer-account-page");
    }

    async connectedCallback() {
      const queryString = window.location.search;
      const params = new URLSearchParams(queryString);

      switch (params.get("menu")) {
        case "orders":
          this.currentActive.classList.remove("isVisible");
          this.currentActive = this.ordersBtn;
          this.currentActive.classList.add("isVisible");
          await this.loadSelectedSection("customer-orders");
          break;

        default:
          this.currentActive.classList.remove("isVisible");
          this.currentActive = this.ordersBtn;
          this.currentActive.classList.add("isVisible");
          await this.loadSelectedSection("customer-orders");
          break;
      }

      this.ordersBtn.addEventListener("click", () => {
        this.handleSelection(this.ordersBtn, "customer-orders");
      });

      this.addressBtn.addEventListener("click", () => {
        this.handleSelection(this.addressBtn, "customer-addresses");
      });

      this.wishlistBtn.addEventListener("click", () => {
        this.handleSelection(this.wishlistBtn, "customer-wishlist");
      });

      this.currentActive.click();
    }

    async handleSelection(newlySelected, sectionToLoad) {
      if (!this.currentActive.isEqualNode(newlySelected)) {
        this.currentActive.classList.remove("isActive");
        this.currentActive = newlySelected;
        this.currentActive.classList.add("isActive");
        await this.loadSelectedSection(sectionToLoad);
      } else {
        this.closeDrawer();
      }
    }

    closeDrawer() {
      if (window.getComputedStyle(this).position === "absolute") {
        this.parentElement.style.maxHeight = `${document.querySelector(".js-customer-account-content").scrollHeight}px`;
        this.classList.remove("isVisible");
      }
    }

    loadPaginationOrders(href) {
      fetch(`${window.location.host}${href}&section_id=customer-orders`)
        .then((response) => response.text())
        .then((responseText) => {
          const html = new DOMParser().parseFromString(
            responseText,
            "text/html"
          );
          const selectors = [".js-customer-account-content"];
          selectors.forEach((selector) => {
            const targetElement = document.querySelector(selector);
            const sourceElement = html.querySelector(selector);
            if (targetElement && sourceElement) {
              targetElement.replaceWith(sourceElement);
            }
          });
          this.loadOverlay.style.opacity = "0";
        })
        .catch(() => {});
    }

    async loadSelectedSection(section) {
      let toFetch = "";
      if (section === "customer-orders") {
        toFetch = `${window.location.pathname}/order/?section_id=${section}`;
      } else {
        toFetch = `${window.location.pathname}/?section_id=${section}`;
      }

      this.loadOverlay.style.opacity = "100%";
      try {
        const response = await fetch(toFetch);
        if (!response.ok) {
          throw new Error();
        }
        const responseText = await response.text();

        const html = new DOMParser().parseFromString(responseText, "text/html");
        const selectors = [".js-customer-account-content"];
        selectors.forEach((selector) => {
          const targetElement = document.querySelector(selector);
          const sourceElement = html.querySelector(selector);
          if (targetElement && sourceElement) {
            targetElement.replaceWith(sourceElement);
          }
        });
        this.loadOverlay.style.opacity = "0";
        if (this.firstLoad) {
          this.firstLoad = false;
          if (window.getComputedStyle(this).position === "absolute") {
            this.parentElement.style.maxHeight = `${this.scrollHeight}px`;
          }
        } else {
          this.closeDrawer();
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  if (!customElements.get("customer-account-navigation")) {
    customElements.define(
      "customer-account-navigation",
      CustomerAccountNavigation
    );
  }
})();
