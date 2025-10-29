import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";

import { createSimpleDropdown } from "../../molecules/SimpleDropdown/SimpleDropdown";

import "./mobile-menu-header.css";

export const createMobileMenuHeader = () => {
  const mobileMenuHeader = document.createElement("header");
  mobileMenuHeader.classList.add("mobile-menu-header");

  const menuTop = document.createElement("div");
  menuTop.classList.add("mobile-menu-header__top");

  const logo = createImage({ srcDesktop: "/logo.svg", className: "contain" });
  logo.classList.add("mobile-menu-header__logo");

  const logoAnchor = document.createElement("a");
  logoAnchor.href = "#";

  logoAnchor.append(logo);

  const leave = createButton({ icon: "/icon-cross.svg" });
  leave.classList.add("js-mobile-menu-header-close");

  menuTop.append(logoAnchor, leave);

  const menuBottom = document.createElement("div");
  menuBottom.classList.add("mobile-menu-header__bottom");

  menuBottom.append(
    createSimpleDropdown({
      dropdownHead: "EUR €",
      dropdownItems: ["DOLLAR $"],
    }),
    createSimpleDropdown({
      dropdownHead: "Deutsch",
      dropdownItems: ["Französisch", "Englisch"],
    })
  );

  mobileMenuHeader.append(menuTop, menuBottom);

  return mobileMenuHeader;
};
