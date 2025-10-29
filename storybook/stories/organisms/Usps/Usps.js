import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./usps.css";

export const createUsps = ({ usps }) => {
  const uspsParent = document.createElement("section");
  uspsParent.classList.add("usps__background");

  const uspBar = document.createElement("div");
  uspBar.classList.add("usps", "page-width");

  usps.forEach((uspItem) => {
    const uspBarItem = document.createElement("article");
    uspBarItem.classList.add("usps__item");
    const title = createText({
      label: uspItem.heading,
      variant: "h3",
      tag: "h3",
    });
    const infoHolder = document.createElement("div");
    infoHolder.classList.add("usps__item__info");

    const description = createText({
      label: uspItem.label,
      variant: "body-light",
    });
    infoHolder.append(description);

    if (uspItem.telefon) {
      infoHolder.append(
        createText({ label: uspItem.telefon, variant: "telefon-text" })
      );
    }

    const svg = createImage({ srcDesktop: uspItem.svg });
    uspBarItem.append(svg, title, infoHolder);
    uspBar.append(uspBarItem);
  });

  uspsParent.append(uspBar);

  return uspsParent;
};
