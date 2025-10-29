import { createText } from "../../atoms/Text/Text";

import "./menu.css";

export const createMenu = ({
  isInMegaMenu = false,
  menu = {
    title: "Parfums",
    sublinks: ["Frauen", "Herren", "Parfum", "Unisex"],
  },
}) => {
  const parent = document.createElement("div");
  parent.classList.add("menu");

  let title;
  if (isInMegaMenu) {
    title = createText({
      label: menu.title,
      tag: "h4",
      variant: "h4",
    });
  } else {
    title = createText({
      label: menu.title,
      tag: "span",
      variant: "body-black",
    });
  }

  const titleLink = document.createElement("a");
  titleLink.href = "#";
  titleLink.classList.add("menu__parent", "menu__link");

  if (isInMegaMenu) {
    titleLink.classList.add("menu__parent--mega-menu");
  }
  titleLink.append(title);
  parent.append(titleLink);

  menu.sublinks.forEach((sublink) => {
    const link = document.createElement("a");
    link.href = "#";
    link.classList.add("menu__link");
    const text = createText({
      label: sublink,
      tag: "span",
      variant: "body-light",
    });
    link.append(text);
    parent.append(link);
  });

  return parent;
};
