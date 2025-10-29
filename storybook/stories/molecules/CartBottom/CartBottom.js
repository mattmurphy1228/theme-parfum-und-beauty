import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./cart-bottom.css";

export const createCartBottom = () => {
  const cartBottom = document.createElement("footer");
  cartBottom.classList.add("cart-footer");

  const cartContent = document.createElement("div");
  cartContent.classList.add("cart-footer__content");

  cartContent.append(
    createText({ label: "Gesamtbetrag", variant: "body-black", tag: "span" }),
    createText({ label: "138€", variant: "body-black", tag: "span" })
  );

  cartBottom.append(
    cartContent,
    createButton({ label: "Sicher zur kasse", size: "large" })
  );
  return cartBottom;
};
