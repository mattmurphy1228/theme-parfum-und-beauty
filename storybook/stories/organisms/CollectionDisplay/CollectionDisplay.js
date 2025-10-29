import "./collection-display.css";

import { createCollectionGrid } from "../../molecules/CollectionGrid/CollectionGrid";

import { createFilterCollection } from "../FilterCollection/FilterCollection";
import { createText } from "../../atoms/Text/Text";

import { createSimpleDropdown } from "../../molecules/SimpleDropdown/SimpleDropdown";

export const createCollectionDisplay = ({
  productAmount = 15,
  filtersP = [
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
  const collectionDisplay = document.createElement("section");
  collectionDisplay.classList.add("page-width", "collection-display");

  collectionDisplay.append(
    createText({
      label: "Entdecken Sie exclusive Parfums",
      tag: "h2",
      variant: "h2",
    })
  );

  const header = document.createElement("div");
  header.classList.add("collection-display__header");

  const filterOpener = document.createElement("button");
  filterOpener.classList.add("collection-display__filter-opener");

  filterOpener.innerHTML = `
    <svg width="64px" height="64px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4 7H20" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M7 12L17 12" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M11 17H13" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
  `;
  filterOpener.append(
    createText({ label: "Filter", tag: "span", variant: "body-light" })
  );

  const amount = createText({
    label: `${productAmount} Artikel`,
    tag: "span",
    variant: "body-light",
  });
  amount.classList.add("collection-display__amount");

  header.append(
    filterOpener,
    amount,
    createSimpleDropdown({
      onClick: true,
      dropdownHead: "Sortierung",
      dropdownItems: ["nicht empfohlen"],
    })
  );

  const collection = document.createElement("div");
  collection.classList.add("collection-display__collection");

  collection.append(createCollectionGrid({ amount: productAmount }));

  const rightSide = document.createElement("div");
  rightSide.classList.add("collection-display__right-side");

  rightSide.append(header, collection);

  const leftSide = document.createElement("div");
  leftSide.classList.add("collection-display__left-side");

  leftSide.append(createFilterCollection({ filters: filtersP }));

  const content = document.createElement("div");
  content.classList.add("collection-display__content");

  content.append(leftSide, rightSide);

  collectionDisplay.append(content);

  return collectionDisplay;
};
