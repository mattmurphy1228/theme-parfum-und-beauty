import { createButton } from "../../atoms/Button/Button";
import { createText } from "../../atoms/Text/Text";

import "./standard-text-with-link.css";

export const createStandardTextWithLink = ({
  title = "Xerjoff",
  text = "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
  link = "shoppen",
  lessGap = false,
}) => {
  const parent = document.createElement("div");
  parent.classList.add("standart-text-with-image");
  parent.append(
    createText({ label: title, tag: "h3", variant: "h3" }),
    createText({
      label: text,
      tag: "p",
      variant: "body-light",
    }),
    createButton({
      label: link,
      variant: "underline-link",
      href: "#",
      noStretchMobile: true,
    })
  );

  if (lessGap) {
    parent.classList.add("standart-text-with-image--less-gap");
  }

  return parent;
};
