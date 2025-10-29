import { createIconWithText } from "../../molecules/IconWithText/IconWithText";

import "./mobile-menu-links.css";

export const createMobileMenuLinks = () => {
  const mobileMenuLinks = document.createElement("div");
  mobileMenuLinks.classList.add("mobile-menu-links");

  mobileMenuLinks.append(
    createIconWithText({ svg: "/icon-account.svg", label: "Account" }),
    createIconWithText({ svg: "/icon-heart-black.svg", label: "Wunschliste" }),
    createIconWithText({ svg: "/icon-cart.svg", label: "Warenkorb" })
  );

  return mobileMenuLinks;
};
