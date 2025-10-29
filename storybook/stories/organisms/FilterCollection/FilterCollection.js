import "./filter-collection.css";

import { createButton } from "../../atoms/Button/Button";

import { createFilterItem } from "../../molecules/FilterItem/FilterItem";

import { createText } from "../../atoms/Text/Text";

export const createFilterCollection = ({
  filters = [
    {
      header: "Kategorien",
      filters: ["Proben", "Sets", "Frauen", "Herren"],
    },
    {
      header: "Marken",
      filters: ["Dubios", "Silent", "Eva"],
    },
    {
      header: "Preis",
      filters: [
        "Unter 100 €",
        "100 € - 200 €",
        "200 € - 500 €",
        "500 € - 1000 €",
      ],
    },
    {
      header: "Duftnoten",
      filters: [
        "Mandarin",
        "Cucumber",
        "Lavender",
        "Caramel",
        "Cherry",
        "Cinamon",
        "Apple",
      ],
    },
  ],
}) => {
  const filterCollection = document.createElement("section");
  filterCollection.classList.add("filter-collection");

  const header = document.createElement("header");
  header.classList.add("filter-collection__header");

  const back = document.createElement("button");
  back.classList.add("filter-collection__back");

  back.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M18.8388 18.8388L1.16113 1.16113" stroke="black" stroke-width="2" stroke-linecap="round"/>
  <path d="M1.1612 18.8388L18.8389 1.16113" stroke="black" stroke-width="2" stroke-linecap="round"/>
</svg>
  `;

  header.append(
    createText({ label: "Filter", tag: "h2", variant: "h1" }),
    back
  );

  filterCollection.append(header);

  filters.forEach((filter) => {
    const needSearch = filter.filters.length > 5;
    filterCollection.append(
      createFilterItem({ item: filter, needsSearch: needSearch })
    );
  });

  const btnGroup = document.createElement("div");
  btnGroup.classList.add("filter-collection__button-group");

  btnGroup.append(
    createButton({ label: "Löschen", variant: "outline-black" }),
    createButton({ label: "Anwenden" })
  );

  filterCollection.append(btnGroup);

  return filterCollection;
};
