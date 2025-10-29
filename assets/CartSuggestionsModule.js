(() => {
  class CartRecommendation extends HTMLElement {
    constructor() {
      super();
      this.products = document.querySelector(".cart-drawer__list-items");
      this.productCount = 3;

      if (this.products) {
        this.productID = this.products
          .querySelector(".cart-product")
          .getAttribute("data-product-id");
      }
    }

    async connectedCallback() {
      try {
        const response = await fetch(
          `${
            window.Shopify.routes.root
          }recommendations/products?product_id=${this.productID}&limit=${this.productCount}&section_id=product-recommendations`
        );
        const responseText = await response.text();
        if (!response.ok) {
          throw new Error("");
        }
        const html = new DOMParser().parseFromString(responseText, "text/html");
        const targetProductCards = this.querySelectorAll(".product-card");
        const newProductCards = Array.from(
          html.querySelectorAll(".product-card")
        );

        targetProductCards.forEach((card, index) => {
          card.replaceWith(newProductCards[index]);
        });
      } catch (error) {
        console.log(error);
      }
    }
  }

  if (!customElements.get("cart-reccommendations")) {
    customElements.define("cart-reccommendations", CartRecommendation);
  }

  const suggestionsSwiper = new Swiper(".js-cart-suggestions-swiper", {
    grabCursor: true,
    scrollbar: {
      el: ".js-cart-suggestions-scrollbar",
    },
  });

  const cartDialog = document.querySelector(".js-cart-drawer");

  const observer = new MutationObserver(() => {
    if (cartDialog.open) {
      suggestionsSwiper.update();
      suggestionsSwiper.slideTo(0, 100);
    }
  });

  observer.observe(cartDialog, { attributes: true });
})();
