import { createText } from "../../atoms/Text/Text";

import "../AccordionItem/accordion-item.css";

import "./filter-item.css";

import "./filter-search.css";

class FilterSearch extends HTMLElement {
  connectedCallback() {
    this.content = this.querySelector(".filter-item__filters");
    this.search = this.querySelector(".filter-search__field");
    this.reset = this.querySelector(".filter__remover-button");
    this.delete = this.querySelector(".filter-search__delete");
    this.selectedFilters = this.parentElement.querySelector(
      ".filter__selected-filters"
    );
    this.selected = 0;
    if (this.search) {
      this.search.addEventListener("input", () => {
        this.onChange();
      });

      this.delete.addEventListener("click", (e) => {
        e.preventDefault();
        this.querySelector(".filter-search__field").value = "";
        this.close();
      });
    }

    this.reset.addEventListener("click", () => {
      this.content.querySelectorAll("input").forEach((input) => {
        input.checked = false;
      });
      this.selectedFilters.innerText = "Alles";
      this.selected = 0;
    });

    this.content.querySelectorAll("input").forEach((input) => {
      input.addEventListener("change", () => {
        const selectedFilter = input.nextSibling.innerText;
        if (input.checked) {
          if (this.selected === 0) {
            this.selectedFilters.innerText = selectedFilter;
          } else {
            this.selectedFilters.innerText += `, ${selectedFilter}`;
          }
          this.selected += 1;
        } else {
          this.selected -= 1;
          if (this.selected === 0) {
            this.selectedFilters.innerText = "Alles";
          } else {
            this.selectedFilters.innerText =
              this.selectedFilters.innerText.replace(`${selectedFilter}, `, "");
            this.selectedFilters.innerText =
              this.selectedFilters.innerText.replace(`, ${selectedFilter}`, "");
          }
        }
      });
    });
  }

  onChange() {
    const searchTerm = this.search.value.trim().toLowerCase();

    if (!searchTerm.length) {
      this.close();
      return;
    }

    this.search.classList.add("isSearching");
    this.searchFilters(searchTerm);
  }

  searchFilters(searchTerm) {
    this.content.querySelectorAll("span").forEach((span) => {
      if (span.innerText.toLowerCase().includes(searchTerm)) {
        span.parentElement.classList.remove("hidden");
      } else {
        span.parentElement.classList.add("hidden");
      }
    });
  }

  close() {
    this.search.classList.remove("isSearching");
    this.content.querySelectorAll("label").forEach((label) => {
      label.classList.remove("hidden");
    });
    this.style.maxHeight = `${this.scrollHeight}px`;
  }

  debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }
}

if (!customElements.get("filter-search-custom")) {
  customElements.define("filter-search-custom", FilterSearch);
}

export const createFilterItem = ({
  item = {
    header: "Kategorie",
    filters: ["Herren", "Frauen", "Divers", "Proben"],
  },
  needsSearch = true,
}) => {
  const accordion = document.createElement("div");
  accordion.classList.add("accordion-item", "accordion-item--filter");

  const head = document.createElement("button");
  head.classList.add("accordion__head", "accordion__head--filter");

  const arrow = document.createElement("div");
  arrow.classList.add("accordion__arrow");
  arrow.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="51" height="51" viewBox="0 0 51 51" fill="none">
            <path d="M18.5996 22.999L25.2996 29.6992L31.9998 22.999" stroke="black"/>
        </svg>
    `;

  const text = document.createElement("div");
  text.classList.add("filter-item__header");

  text.append(
    createText({
      label: item.header,
      tag: "span",
      variant: "body-light",
      upperCase: true,
    })
  );
  const selected = createText({
    label: "Alles",
    tag: "span",
    variant: "body-light",
    color: "dark-gray",
  });
  selected.classList.add("filter__selected-filters");
  text.append(selected);
  head.append(text, arrow);

  accordion.append(head);

  const content = document.createElement("filter-search-custom");
  content.classList.add("accordion__content", "accordion__content--filter");

  const remover = document.createElement("button");
  remover.append(
    createText({
      label: "Auswahl aufheben",
      tag: "span",
      variant: "body-medium",
      underline: true,
    })
  );
  remover.classList.add("filter__remover-button", "filter__text-left");

  content.append(remover);

  const filters = document.createElement("div");
  filters.classList.add("filter-item__filters");

  item.filters.forEach((filter) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("filter-item__checkbox");
    checkbox.style.setProperty("--checkmark", "url('/icon-checkmark.svg')");

    const label = document.createElement("label");
    label.classList.add("filter-item__input-group");
    label.append(
      checkbox,
      createText({ label: filter, variant: "body-light", tag: "span" })
    );
    filters.append(label);
  });

  content.append(filters);

  accordion.append(content);

  head.addEventListener("click", () => {
    if (accordion.classList.contains("isOpen")) {
      content.style.maxHeight = `0`;
      accordion.classList.remove("isOpen");
    } else {
      content.style.maxHeight = `${content.scrollHeight}px`;
      accordion.classList.add("isOpen");
      const eventOpen = new CustomEvent("openAccordionItem", {
        bubbles: true,
        detail: accordion,
      });
      accordion.dispatchEvent(eventOpen);
    }
  });

  if (needsSearch) {
    const search = document.createElement("div");
    search.classList.add("filter-search");

    const searchField = document.createElement("input");
    searchField.classList.add("filter-search__field");
    searchField.type = "search";
    searchField.placeholder = "Suche";

    const lupe = document.createElement("div");
    lupe.classList.add("filter-search__lupe");

    lupe.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
    <mask id="mask0_2071_7928" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="18" height="18">
      <path d="M17.9999 0.132812H0.211914V17.8668H17.9999V0.132812Z" fill="white" />
    </mask>
    <g mask="url(#mask0_2071_7928)">
      <path d="M17.768 16.5177L13.812 12.5597C15.0307 11.035 15.6175 9.10066 15.4516 7.15583C15.2856 5.211 14.3795 3.40407 12.9201 2.10786C11.4608 0.811645 9.55953 0.125049 7.6087 0.189735C5.65788 0.254422 3.80631 1.06545 2.43602 2.45549C1.06573 3.84553 0.281279 5.70852 0.244517 7.66007C0.207754 9.61162 0.921487 11.5028 2.23845 12.9435C3.55542 14.3842 5.37513 15.2643 7.32213 15.4025C9.26914 15.5406 11.1949 14.9261 12.702 13.6857L16.65 17.6327C16.7234 17.7061 16.8106 17.7644 16.9065 17.8041C17.0024 17.8438 17.1052 17.8643 17.209 17.8643C17.3128 17.8643 17.4156 17.8438 17.5115 17.8041C17.6075 17.7644 17.6946 17.7061 17.768 17.6327C17.8414 17.5593 17.8997 17.4722 17.9394 17.3763C17.9791 17.2803 17.9996 17.1775 17.9996 17.0737C17.9996 16.9699 17.9791 16.8671 17.9394 16.7712C17.8997 16.6753 17.8414 16.5881 17.768 16.5147M1.79302 7.77773C1.79282 6.57854 2.14824 5.40622 2.81433 4.40904C3.48042 3.41185 4.42727 2.63459 5.53512 2.17554C6.64297 1.71649 7.86207 1.59628 9.03824 1.83011C10.2144 2.06394 11.2948 2.6413 12.1429 3.48919C12.9909 4.33708 13.5684 5.4174 13.8024 6.59353C14.0365 7.76967 13.9165 8.98878 13.4576 10.0967C12.9987 11.2046 12.2216 12.1516 11.2245 12.8179C10.2275 13.4841 9.05521 13.8397 7.85602 13.8397C6.24875 13.8379 4.70783 13.1986 3.57123 12.0622C2.43463 10.9258 1.79514 9.385 1.79302 7.77773Z" fill="#878787" />
    </g>
  </svg>
    `;

    const delBtn = document.createElement("button");
    delBtn.classList.add("filter-search__delete");
    delBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M18.8378 18.8398L1.16016 1.16211" stroke="black" stroke-width="2" stroke-linecap="round" />
    <path d="M1.16217 18.8398L18.8398 1.16211" stroke="black" stroke-width="2" stroke-linecap="round" />
  </svg>
    `;

    search.append(searchField, lupe, delBtn);

    content.prepend(search);
  }

  return accordion;
};
