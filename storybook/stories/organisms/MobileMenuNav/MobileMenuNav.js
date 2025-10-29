import { createMobileMenuItem } from "../../molecules/MobileMenuItem/MobileMenuItem";
import { createImage } from "../../atoms/Image/Image";

import { createMobileMenuChild } from "../../molecules/MobileMenuChild/MobileMenuChild";

import "./mobile-menu-nav.css";
import { createText } from "../../atoms/Text/Text";

import { createMobileMenuLinks } from "../MobileMenuLinks/MobileMenuLinks";

export const createMobileMenuNav = ({
  headerMenus = [
    { title: "damen", img: "womanCollection.png" },
    { title: "heren", img: "menCollection.png" },
  ],
  menus = [
    {
      parent: {
        title: "Parfums",
        img: "/menuPic.png",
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
    {
      parent: {
        title: "Parfums",
        img: "",
        link: "#",
      },
      sublinks: [
        {
          parent: {
            title: "Männer",
            img: "/menuPic.png",
            link: "#",
          },
          sublinks: [
            {
              parent: {
                title: "Männer",
                img: "/menuPic.png",
                link: "#",
              },
              sublinks: [],
            },
          ],
        },
      ],
    },
    {
      parent: {
        title: "Parfums",
        img: "",
        link: "#",
      },
      sublinks: [],
    },
  ],
}) => {
  const mainNav = document.createElement("section");
  mainNav.classList.add("mobile-menu-main-navigation");

  const nav = document.createElement("nav");
  nav.classList.add("mobile-menu-nav", "mobile-menu-child--show");

  if (headerMenus.length !== 0) {
    const headerNav = document.createElement("a");
    headerNav.href = "#";
    headerNav.classList.add("mobile-menu-nav__header-menus");
    headerMenus.forEach((menu) => {
      const parent = document.createElement("div");
      parent.classList.add("mobile-menu-nav__header-menu");
      const pic = createImage({ srcDesktop: menu.img, className: "cover" });
      pic.classList.add("mobile-menu-nav__header-pic");

      const text = createText({
        label: menu.title,
        tag: "h4",
        variant: "h4",
        color: "white",
      });
      text.classList.add("mobile-menu-nav__header-menu-text");
      parent.append(pic, text);
      headerNav.append(parent);
    });
    nav.append(headerNav);
  }

  const menuHolder = document.createElement("div");
  menuHolder.classList.add("mobile-menu-nav__menus");

  nav.append(menuHolder, createMobileMenuLinks({}));
  mainNav.append(nav);
  menus.forEach((menu) => {
    const submenu = createMobileMenuItem({ menu: menu });
    menuHolder.append(submenu);
    if (menu.sublinks.length !== 0) {
      mainNav.append(
        createMobileMenuChild({
          parentMenu: menu.parent,
          menus: menu.sublinks,
          openElement: submenu,
          parentNav: nav,
          appendingOn: mainNav,
        })
      );
    }
  });

  // nav.style.maxHeight = `${nav.scrollHeight}px`;

  return mainNav;
};
