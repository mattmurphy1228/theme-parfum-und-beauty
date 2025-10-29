import { createMobileMenuItem } from "../MobileMenuItem/MobileMenuItem";
import { createImage } from "../../atoms/Image/Image";

import "../../organisms/MobileMenuNav/mobile-menu-nav.css";
import "./mobile-menu-child.css";
import { createText } from "../../atoms/Text/Text";

import { animateSublink, closeSublink } from "./MobileMenuChildModule";

export const createMobileMenuChild = ({
  openElement,
  parentNav,
  appendingOn,
  parentMenu = {
    title: "Makeup",
    link: "#",
    img: "/menuPic.png",
  },
  menus = [
    {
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
  ],
}) => {
  const nav = document.createElement("nav");
  nav.classList.add("mobile-menu-nav");

  if (appendingOn) {
    nav.classList.add("mobile-menu-child--hide");
  }

  const upperNav = document.createElement("button");
  upperNav.classList.add("mobile-menu-child-top");

  const back = document.createElement("div");
  back.append(
    createImage({ srcDesktop: "/icon-backArrow.svg", className: "contain" })
  );
  back.classList.add("mobile-menu-child-back");
  upperNav.append(back);

  if (parentMenu.img !== "") {
    const pic = createImage({
      srcDesktop: parentMenu.img,
      className: "contain",
    });
    pic.classList.add("mobile-menu-child-image");
    upperNav.append(pic);
  }

  upperNav.append(
    createText({ label: parentMenu.title, tag: "span", variant: "body-black" })
  );

  const menuHolder = document.createElement("div");
  menuHolder.classList.add("mobile-menu-nav__menus");

  const headerLink = document.createElement("a");
  headerLink.href = parentMenu.link;
  headerLink.append(
    createText({
      label: `ALLE ${parentMenu.title}`,
      tag: "span",
      variant: "body-medium",
      underline: true,
      upperCase: true,
    })
  );

  headerLink.classList.add("mobile-menu-child-parent-link");

  menuHolder.append(headerLink);

  nav.append(upperNav, menuHolder);

  if (appendingOn) {
    appendingOn.append(nav);
  }
  const many = menus.length;
  menus.forEach((menu, index) => {
    const subLink = createMobileMenuItem({ menu: menu });
    if (index + 1 === many) {
      subLink.classList.add("mobile-menu-child--no-border");
    }
    menuHolder.append(subLink);
    if (menu.sublinks.length !== 0) {
      const subMenu = createMobileMenuChild({
        parentMenu: menu.parent,
        menus: menu.sublinks,
        parentNav: nav,
        openElement: subLink,
        appendingOn: appendingOn,
      });
      if (appendingOn) {
        appendingOn.append(subMenu);
      }
    }
  });
  if (appendingOn) {
    animateSublink(parentNav, nav, openElement);
    closeSublink(parentNav, nav, upperNav);
  }

  return nav;
};
