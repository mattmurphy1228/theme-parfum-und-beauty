import { createImage } from "../../atoms/Image/Image";

import "./payment-and-delivery.css";

export const createPaymentAndDelivery = ({ logo = "/paypal.svg" }) => {
  const parent = document.createElement("div");
  parent.classList.add("pad");

  for (let counter = 0; counter < 8; counter += 1) {
    parent.append(createImage({ srcDesktop: logo, className: "contain" }));
  }

  return parent;
};
