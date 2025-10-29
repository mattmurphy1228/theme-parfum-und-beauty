import { createMenu } from "../../molecules/Menu/Menu";
import { createText } from "../../atoms/Text/Text";

import "./footer-menu.css";

export const createFooterMenu = ({ footerMenus, numColumnsDesktop = 6 }) => {
  const footerMenu = document.createElement("footer");
  footerMenu.classList.add("footer-menu", "page-width");

  const footerHolderMobile = document.createElement("div");
  footerHolderMobile.classList.add("footer-menu__holder--mobile");

  const footerMenuLeft = document.createElement("div");
  const footerMenuRight = document.createElement("div");
  footerMenuLeft.classList.add("footer-menu__column");
  footerMenuRight.classList.add("footer-menu__column");

  footerMenus.forEach((menu, index) => {
    if (index % 2 === 0) {
      footerMenuRight.append(createMenu({ menu: menu }));
    } else {
      footerMenuLeft.append(createMenu({ menu: menu }));
    }
  });

  footerHolderMobile.append(footerMenuLeft, footerMenuRight);

  const footerHolderDesktop = document.createElement("div");
  footerHolderDesktop.classList.add("footer-menu__holder--desktop");
  const columnsDesktop = [];
  for (let counter = 0; counter < numColumnsDesktop; counter += 1) {
    const column = document.createElement("div");
    column.classList.add("footer-menu__column");
    columnsDesktop.push(column);
    footerHolderDesktop.append(column);
  }

  footerMenus.forEach((menu, index) => {
    const column = index % columnsDesktop.length;
    columnsDesktop[column].append(createMenu({ menu: menu }));
  });

  footerMenu.append(
    footerHolderMobile,
    footerHolderDesktop,
    createText({
      label: "* inkl. ges. MwSt. zzgl. Versandkosten",
      variant: "body-light",
      tag: "p",
    })
  );

  return footerMenu;
};
