import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./icon-with-text.css";

export const createIconWithText = ({
  svg = "/icon-account.svg",
  label = "Account",
}) => {
  const parent = document.createElement("a");
  parent.href = "#";
  parent.classList.add("icon-with-text");

  const icon = createImage({ srcDesktop: svg, className: "contain" });
  icon.classList.add("flex-shrink0", "icon-with-text__icon");

  parent.append(
    icon,
    createText({ label: label, variant: "body-light", tag: "span" })
  );

  return parent;
};
