import { createImage } from "../../atoms/Image/Image";

import "./search.css";

export const createSearch = () => {
  const search = document.createElement("search");
  search.classList.add("search");

  const searchField = document.createElement("input");
  searchField.classList.add("search__field");
  searchField.type = "text";
  searchField.placeholder = "Suche";

  const lupe = createImage({
    srcDesktop: "/icon-lupe.svg",
    className: "contain",
  });
  lupe.classList.add("search__lupe");

  search.append(searchField, lupe);

  return search;
};
