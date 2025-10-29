/* eslint-disable no-throw-literal */
/* eslint-disable no-alert */
/* eslint-disable no-restricted-globals */
(() => {
  class CustomerOrderInfo extends HTMLElement {
    constructor() {
      super();
      this.cart = document.querySelector("cart-drawer");

      this.closers = this.querySelectorAll(".js-return");
      this.buyAgainBtns = this.querySelectorAll(".js-buy-again");

      this.order = JSON.parse(
        this.querySelector(".js-order-line-items").innerHTML
      );

      this.items = [];
      this.order.forEach((item) => {
        this.items.push({
          id: item.variant_id,
          quantity: item.quantity,
        });
      });

      this.formData = {
        items: this.items,
      };
    }

    connectedCallback() {
      this.closers.forEach((closer) => {
        closer.addEventListener("click", () => {
          this.hide();
        });
      });

      this.buyAgainBtns.forEach((btn) => {
        btn.addEventListener("click", async () => {
          this.cart.addToCart(this.formData);
        });
      });
    }

    reveal() {
      this.classList.remove("notVisible");
      this.classList.add("isVisible");

      this.parentElement.style.height = `${this.scrollHeight}px`;
    }

    hide() {
      this.classList.remove("isVisible");
      this.classList.add("notVisible");
      this.parentElement.style.height = "unset";
    }
  }

  if (!customElements.get("order-info")) {
    customElements.define("order-info", CustomerOrderInfo);
  }
})();
