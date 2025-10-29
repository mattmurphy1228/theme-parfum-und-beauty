import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./cart-suggestion.css";

export const createCartSuggestion = () => {
  const cartSuggestionMiddle = document.createElement("div");
  cartSuggestionMiddle.classList.add("cart-suggestion-middle");

  const cartSuggestionText = document.createElement("div");
  cartSuggestionText.classList.add("cart-suggestion-text");

  const pic = createImage({
    srcDesktop: "/suggestionPic.png",
    className: "contain",
  });
  pic.classList.add("cart-suggestion-image");

  cartSuggestionText.append(
    createText({
      label: "KILIAN PARIS",
      upperCase: true,
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Woman in Gold Travel Set",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "138 €",
      variant: "body-black",
      tag: "span",
    })
  );

  const mobileBtn = createButton({
    label: "hinzufügen",
    variant: "outline-black",
  });
  mobileBtn.classList.add("cart-suggestion--mobile");

  const desktopBtn = createButton({
    label: "hinzufügen",
    variant: "outline-black",
  });
  desktopBtn.classList.add("cart-suggestion--desktop");

  cartSuggestionMiddle.append(cartSuggestionText, mobileBtn);

  const cartSuggestion = document.createElement("article");
  cartSuggestion.classList.add("cart-suggestion");

  cartSuggestion.append(pic, cartSuggestionMiddle, desktopBtn);

  return cartSuggestion;
};
