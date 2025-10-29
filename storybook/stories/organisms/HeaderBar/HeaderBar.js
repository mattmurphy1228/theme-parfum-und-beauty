import { createImage } from "../../atoms/Image/Image";

import { createSearch } from "../../molecules/Search/Search";

import { createIconWithText } from "../../molecules/IconWithText/IconWithText";

import "./header-bar.css";

export const createHeaderBar = () => {
  const headerBar = document.createElement("header");
  headerBar.classList.add("header-bar", "page-width");

  const mobileHeader = document.createElement("div");
  mobileHeader.classList.add("mobile-header");

  const mobileHeaderBar = document.createElement("div");
  mobileHeaderBar.classList.add("mobile-header-bar");

  const burger = createImage({
    srcDesktop: "/icon-burger.svg",
    className: "contain",
  });
  burger.classList.add("header-bar__flex-stay");

  const logo = createImage({ srcDesktop: "/logo.svg", className: "contain" });
  logo.classList.add("header-bar__logo");

  const cart = createImage({
    srcDesktop: "/icon-cart.svg",
    className: "contain",
  });
  cart.classList.add("header-bar__flex-stay");

  mobileHeaderBar.append(burger, logo, cart);

  mobileHeader.append(mobileHeaderBar, createSearch({}));

  const desktopHeaderBar = document.createElement("div");
  desktopHeaderBar.classList.add("desktop-header-bar");

  const desktopSearch = createSearch({});
  desktopSearch.classList.add("desktop-header-bar--max-width");

  const desktopNav = document.createElement("nav");
  desktopNav.classList.add(
    "desktop-header-bar__nav",
    "desktop-header-bar--max-width"
  );

  desktopNav.append(
    createIconWithText({ svg: "/icon-account.svg", label: "Account" }),
    createIconWithText({ svg: "/icon-heart-black.svg", label: "Wunschliste" }),
    createIconWithText({ svg: "/icon-cart.svg", label: "Warenkorb" })
  );

  desktopHeaderBar.append(desktopSearch, logo.cloneNode(true), desktopNav);

  headerBar.append(mobileHeader, desktopHeaderBar);

  return headerBar;
};
