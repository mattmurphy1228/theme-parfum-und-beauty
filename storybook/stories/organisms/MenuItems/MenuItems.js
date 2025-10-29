import { createText } from "../../atoms/Text/Text";

import "./menu-items.css";

export const createMenuItems = ({
  items = [
    "marken",
    "parfums",
    "gesicht",
    "körper",
    "clean beauty",
    "Beauty food",
    "Make-up",
    "haare",
    "herren",
    "raumdüfte",
    "accessoires",
  ],
}) => {
  const menuItems = document.createElement("div");
  menuItems.classList.add("menu-items", "page-width");

  items.forEach((item) => {
    menuItems.append(
      createText({ label: item, variant: "body-light", tag: "span" })
    );
  });

  return menuItems;
};
