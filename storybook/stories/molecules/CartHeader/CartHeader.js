import { createText } from "../../atoms/Text/Text";

import "./cart-header.css";

export const createCartHeader = ({ progress = 30 }) => {
  const cartHeader = document.createElement("header");
  cartHeader.classList.add("cart-header");

  const head = document.createElement("div");
  head.classList.add("cart-header__head");

  const back = document.createElement("button");
  back.classList.add("standard-function-button");
  back.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M18.8378 18.8388L1.16016 1.16113" stroke="black" stroke-width="2" stroke-linecap="round"/>
  <path d="M1.16217 18.8388L18.8398 1.16113" stroke="black" stroke-width="2" stroke-linecap="round"/>
</svg>
  `;
  head.append(
    createText({ label: "Warenkorb", variant: "h1", tag: "h1" }),
    back
  );

  cartHeader.append(head);

  const cartBody = document.createElement("div");
  cartBody.classList.add("cart-header__body");

  switch (progress) {
    case 0:
      cartBody.append(
        createText({
          label: "Ihr Warenkorb ist leer!",
          variant: "body-medium",
          tag: "span",
        })
      );
      break;

    case 100:
      cartBody.append(
        createText({
          label: "Kostenloser Versand erreicht!",
          variant: "body-medium",
          tag: "span",
        })
      );
      break;
    default:
      cartBody.append(
        createText({
          label: "Nur noch 25€ für kostenfreien versand!",
          variant: "body-medium",
          tag: "span",
        })
      );
      break;
  }

  document.documentElement.style.setProperty("--progress", `${progress}%`);
  const progressBar = document.createElement("div");
  progressBar.classList.add("cart-header__progressbar");
  const progressWidth = document.createElement("div");
  progressWidth.classList.add("cart-header__progress");

  progressBar.append(progressWidth);

  cartBody.append(progressBar);

  cartHeader.append(cartBody);

  return cartHeader;
};
