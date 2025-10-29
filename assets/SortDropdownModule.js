(() => {
  class SortDropdown extends HTMLElement {
    constructor() {
      super();
      this.head = this.querySelector(".dropdown-head");
      this.buttons = this.querySelectorAll("button");
    }

    connectedCallback() {
      this.buttons.forEach((button) => {
        button.addEventListener("click", () => {
          this.exchangeHead(button);
        });
      });
    }

    exchangeHead(target) {
      const targetName = target.querySelector("span").innerText;
      const targetAttribute = target.getAttribute("data-sort-option");

      target.querySelector("span").innerText =
        this.head.querySelector("span").innerText;
      this.head.querySelector("span").innerText = targetName;

      target.setAttribute(
        "data-sort-option",
        this.head.getAttribute("data-sort-option")
      );
      this.head.setAttribute("data-sort-option", targetAttribute);
    }
  }

  if (!customElements.get("sort-dropdown")) {
    customElements.define("sort-dropdown", SortDropdown);
  }
})();
