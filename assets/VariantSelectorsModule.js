/* eslint-disable class-methods-use-this */
(() => {
  class VariantSelectors extends HTMLElement {
    connectedCallback() {
      const variantSelectBtns = this.querySelectorAll(".variant-select-btn");

      variantSelectBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const variantID = btn.getAttribute("data-variant-id");
          this.updateQueryString("variant", variantID);

          const eventUpdatedVariant = new CustomEvent("updatedVariant", {
            bubbles: true,
            detail: variantID,
          });
          document.querySelector("p-d-p").dispatchEvent(eventUpdatedVariant);
        });
      });
    }

    updateQueryString(key, value, url) {
      let newUrl = url || window.location.href;

      let updated = "";
      const re = new RegExp(`([?&])${key}=.*?(&|#|$)(.*)`, "gi");
      let hash;

      if (re.test(newUrl)) {
        if (typeof value !== "undefined" && value !== null) {
          updated = newUrl.replace(re, `$1${key}=${value}$2$3`);
        } else {
          hash = newUrl.split("#");
          newUrl = hash[0].replace(re, "$1$3").replace(/(&|\?)$/, "");
          if (typeof hash[1] !== "undefined" && hash[1] !== null) {
            newUrl += `#${hash[1]}`;
          }
          updated = newUrl;
        }
      } else if (typeof value !== "undefined" && value !== null) {
        const separator = newUrl.indexOf("?") !== -1 ? "&" : "?";
        hash = newUrl.split("#");
        newUrl = `${hash[0] + separator + key}=${value}`;
        if (typeof hash[1] !== "undefined" && hash[1] !== null) {
          newUrl += `#${hash[1]}`;
        }
        updated = newUrl;
      } else {
        updated = newUrl;
      }

      window.history.replaceState({ path: updated }, "", updated);
    }
  }
  customElements.define("variant-selectors", VariantSelectors);
})();
