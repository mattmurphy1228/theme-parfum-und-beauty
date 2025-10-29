/* eslint-disable max-classes-per-file */
/* eslint-disable no-alert */
/* eslint-disable no-restricted-globals */
(() => {
  class CustomerOrders extends HTMLElement {
    constructor() {
      super();
      this.closer = this.querySelector(".js-orders-closer");
      this.accountPage = document.querySelector(".js-customer-account-page");
      this.orderInfoBtns = this.querySelectorAll(".js-order-info-opener");
      this.orderInfos = this.querySelectorAll("order-info");

      this.navigationModule = document.querySelector(
        "customer-account-navigation"
      );

      this.paginationLinks = this.querySelectorAll(".js-pagination-link");
    }

    connectedCallback() {
      this.closer.addEventListener("click", () => {
        const drawer = document.querySelector("customer-account-navigation");
        this.accountPage.style.maxHeight = `${drawer.scrollHeight}px`;
        drawer.classList.add("isVisible");
      });

      this.orderInfoBtns.forEach((opener) => {
        const hisID = opener.getAttribute("data-order-id");
        opener.addEventListener("click", () => {
          this.orderInfos.forEach((orderInfo) => {
            if (orderInfo.getAttribute("data-order-id") === hisID) {
              orderInfo.reveal();
            }
          });
        });
      });

      if (this.paginationLinks) {
        this.paginationLinks.forEach((link) => {
          link.addEventListener("click", (e) => {
            e.preventDefault();
            this.navigationModule.loadPaginationOrders(link.href);
          });
        });
      }
    }
  }

  if (!customElements.get("customer-orders")) {
    customElements.define("customer-orders", CustomerOrders);
  }
})();
