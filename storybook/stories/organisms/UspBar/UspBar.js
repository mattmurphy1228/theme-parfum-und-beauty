import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./usp-bar.css";

export const createUspBar = ({ uspItems }) => {
  const uspBarWrapper = document.createElement("section");
  uspBarWrapper.classList.add("usp-bar-wrapper");
  const uspBar = document.createElement("section");
  uspBar.classList.add("usp-bar", "page-width");

  uspItems.forEach((uspItem) => {
    const uspBarItem = document.createElement("div");
    uspBarItem.classList.add("usp-bar__item");
    const text = createText({
      label: uspItem.label,
      variant: "usp-bar-text",
      color: "white",
    });
    const svg = createImage({ srcDesktop: uspItem.svg });
    uspBarItem.append(svg, text);
    uspBar.append(uspBarItem);
  });

  uspBarWrapper.append(uspBar);

  return uspBarWrapper;
};
