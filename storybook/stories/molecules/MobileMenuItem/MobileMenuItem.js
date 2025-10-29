import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./mobile-menu-item.css";

export const createMobileMenuItem = ({
  menu = {
    parent: {
      title: "Parfums",
      img: "",
      link: "#",
    },
    sublinks: [
      {
        parent: {
          title: "Frauen",
          img: "/menuPic.png",
          link: "#",
        },
        sublinks: [],
      },
    ],
  },
}) => {
  let menuItem;
  if (menu.sublinks.length === 0) {
    menuItem = document.createElement("a");
    menuItem.href = "#";
  } else {
    menuItem = document.createElement("button");
  }

  menuItem.classList.add("mobile-menu-item");

  const leftSide = document.createElement("div");
  leftSide.classList.add("mobile-menu-item__left");

  const linkTitle = createText({
    label: menu.parent.title,
    tag: "span",
    variant: "body-light",
  });

  if (menu.parent.img !== "") {
    const pic = createImage({
      srcDesktop: menu.parent.img,
      className: "contain",
    });
    pic.classList.add("mobile-menu-item__image");
    leftSide.append(pic);
  }

  leftSide.append(linkTitle);

  menuItem.append(leftSide);

  if (menu.sublinks.length !== 0) {
    const icon = createImage({
      srcDesktop: "icon-arrow-right.svg",
      className: "contain",
    });
    const iconHolder = document.createElement("div");
    iconHolder.classList.add("mobile-menu-item__icon");
    iconHolder.append(icon);
    menuItem.append(iconHolder);
  }

  return menuItem;
};
