import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createMenu } from "../Menu/Menu";

import "./mega-menu.css";

export const createMegaMenu = ({
  menu = {
    offerPic1: "",
    offerText1: "",
    offerPic2: "",
    offerText2: "",
    subMenus: [
      {
        title: "Frauen",
        sublinks: ["Haare", "Augenbrauen"],
      },
      {
        title: "Männer",
        sublinks: ["Bart"],
      },
      {
        title: "Divers",
        sublinks: ["Haare"],
      },
      {
        title: "Vegan",
        sublinks: [],
      },
    ],
  },
}) => {
  const megaMenu = document.createElement("nav");
  megaMenu.classList.add("mega-menu", "page-width");

  let numColumns = 3;
  if (menu.offerPic1 === "") {
    numColumns = 4;
  }

  const navColumns = document.createElement("div");
  navColumns.classList.add("mega-menu__columns");

  if (menu.offerPic1 !== "") {
    if (menu.offerPic2 !== "") {
      navColumns.classList.add("--min-height-2");
    } else {
      navColumns.classList.add("--min-height-1");
    }
  }

  const columns = [];
  for (let i = 0; i < numColumns; i += 1) {
    const column = document.createElement("div");
    column.classList.add("mega-menu__column");
    columns.push(column);
    navColumns.append(column);
    if (i + 1 !== numColumns) {
      const devider = document.createElement("div");
      devider.classList.add("mega-menu__devider");
      navColumns.append(devider);
    }
  }

  menu.subMenus.forEach((subMenu, index) => {
    const column = columns[index % numColumns];
    column.append(createMenu({ isInMegaMenu: true, menu: subMenu }));
  });

  megaMenu.append(navColumns);

  const picHolder = document.createElement("div");
  picHolder.classList.add("mega-menu__offer-holder");

  if (menu.offerPic1 !== "") {
    const offer1 = document.createElement("a");
    offer1.classList.add("mega-menu__offer");

    const pic1 = createImage({
      srcDesktop: menu.offerPic1,
      className: "cover",
    });
    pic1.classList.add("mega-menu__image");

    offer1.append(
      pic1,
      createText({ label: menu.offerText1, tag: "span", variant: "body-light" })
    );
    picHolder.append(offer1);
    megaMenu.append(picHolder);
  }

  if (menu.offerPic2 !== "") {
    const offer1 = document.createElement("a");
    offer1.classList.add("mega-menu__offer");

    const pic1 = createImage({
      srcDesktop: menu.offerPic2,
      className: "cover",
    });
    pic1.classList.add("mega-menu__image");

    offer1.append(
      pic1,
      createText({ label: menu.offerText2, tag: "span", variant: "body-light" })
    );
    picHolder.append(offer1);
    megaMenu.append(picHolder);
  }

  return megaMenu;
};
