/* eslint-disable no-alert */
/* eslint-disable no-restricted-globals */
(() => {
  function openModal(dialog) {
    dialog.showModal();
    document.body.classList.add("remove-scrolling");
  }

  function handleDialog(dialog) {
    const dialogCloser = dialog.querySelector(".js-dialog-closer");

    function closeDrawer(drawer) {
      drawer.close();
      document.body.classList.remove("remove-scrolling");
    }

    dialogCloser.addEventListener("click", () => {
      closeDrawer(dialog);
    });

    dialog.addEventListener("click", (e) => {
      const dialogDimensions = dialog.getBoundingClientRect();
      if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
      ) {
        closeDrawer(dialog);
      }
    });
  }

  class CustomerAddresses extends HTMLElement {
    constructor() {
      super();
      this.closer = this.querySelector(".js-addresses-closer");
      this.accountPage = document.querySelector(".js-customer-account-page");
      this.addAddressBtns = this.querySelectorAll(".js-add-address");
      this.addAddressDialog = this.querySelector(".js-add-address-dialog");

      this.editAddressesBtns = this.querySelectorAll(".js-edit-address");

      this.deleteAddressesBtnOpeners = this.querySelectorAll(
        ".js-delete-address-opener"
      );
      this.deleteAddressesBtns = this.querySelectorAll(".js-delete-address");
      this.popupClosers = this.querySelectorAll(".js-close-delete");
      this.popups = this.querySelectorAll(".addresses__delete-popup");

      this.editAddressesForms = this.querySelectorAll(".js-edit-address-form");
    }

    connectedCallback() {
      this.closer.addEventListener("click", () => {
        const drawer = document.querySelector("customer-account-navigation");
        this.accountPage.style.maxHeight = `${drawer.scrollHeight}px`;
        drawer.classList.add("isVisible");
      });

      this.addAddressBtns.forEach((opener) => {
        opener.addEventListener("click", () => {
          openModal(this.addAddressDialog);
        });
      });

      this.editAddressesBtns.forEach((opener) => {
        const dialog = opener.parentElement.querySelector(
          ".js-edit-address-dialog"
        );
        opener.addEventListener("click", () => {
          openModal(dialog);
        });

        handleDialog(dialog);
      });

      this.editAddressesForms.forEach((form) => {
        const selectElement = form.querySelector("select");
        const defaultLocalizedCountry = selectElement.dataset.default;
        if (selectElement.value === "---") {
          selectElement.value = "Germany";
        } else {
          selectElement.childNodes.forEach((option) => {
            if (option.textContent === defaultLocalizedCountry) {
              selectElement.value = option.value;
            }
          });
        }
      });

      handleDialog(this.addAddressDialog);

      this.deleteAddressesBtnOpeners.forEach((opener) => {
        opener.addEventListener("click", () => {
          const form = opener.nextElementSibling;
          form.classList.add("addresses__delete-popup--active");
        });
      });

      this.popupClosers.forEach((closer) => {
        closer.addEventListener("click", (e) => {
          e.preventDefault();
          closer.parentElement.parentElement.classList.remove(
            "addresses__delete-popup--active"
          );
        });
      });

      this.deleteAddressesBtns.forEach((deleter) => {
        deleter.addEventListener("click", async (e) => {
          e.preventDefault();
          const formData = new FormData(deleter.parentElement.parentElement);
          try {
            const addressID = deleter.getAttribute("data-address-id");
            const url = window.location.href;
            await fetch(`${url}/addresses/${addressID}`, {
              method: "POST",
              body: formData,
            });
            location.reload();
          } catch (error) {
            window.alert(
              "Ein fehler ist aufgetreten. Versuche es später erneut"
            );
          }
        });
      });
    }
  }

  if (!customElements.get("customer-addresses")) {
    customElements.define("customer-addresses", CustomerAddresses);
  }
})();
