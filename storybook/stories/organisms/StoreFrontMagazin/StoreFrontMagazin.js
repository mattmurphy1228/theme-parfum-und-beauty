import { createBlogCard } from "../../molecules/BlogCard/BlogCard";
import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./storefront-magazin.css";

export const createStoreFrontMagazin = () => {
  const storeFrontMagazin = document.createElement("section");
  storeFrontMagazin.classList.add("store-front-magazin", "page-width");

  const magazinHeader = document.createElement("header");
  magazinHeader.classList.add("store-front-magazin__header");

  magazinHeader.append(
    createText({ label: "Das DPAB Magazin", tag: "h2", variant: "h2" }),
    createButton({ label: "alle anzeigen", href: "#" })
  );

  const contentLayout = document.createElement("div");
  contentLayout.classList.add("store-front-magazin__layout");

  contentLayout.append(
    createBlogCard({ size: "large" }),
    createBlogCard({ size: "normal" }),
    createBlogCard({ size: "normal" })
  );

  storeFrontMagazin.append(magazinHeader, contentLayout);

  return storeFrontMagazin;
};
