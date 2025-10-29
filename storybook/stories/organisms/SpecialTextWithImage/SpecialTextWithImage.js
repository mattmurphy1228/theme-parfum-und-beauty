import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./liljana.css";

export const createSpecialTextWithImage = () => {
  const main = document.createElement("section");
  main.classList.add("stwi", "page-width");

  const pic = createImage({ srcDesktop: "/Liljana.png", className: "cover" });
  pic.classList.add("stwi__image");

  const content = document.createElement("div");
  content.classList.add("stwi__content");

  const signature = document.createElement("span");
  signature.innerText = "Liljana Turbic-Jasarovska";
  signature.classList.add("stwi__signature");

  content.append(
    signature,
    createText({
      label: "Gründerin & geschäftsführering",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore.",
      variant: "body-light",
      tag: "p",
    })
  );
  main.append(pic, content);
  return main;
};
