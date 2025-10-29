import { createCartBottom } from "../../molecules/CartBottom/CartBottom";
import { createCartHeader } from "../../molecules/CartHeader/CartHeader";
import { createCartProduct } from "../../molecules/CartProduct/CartProduct";
import { createCartSuggestions } from "../../molecules/CartSuggestions/CartSuggestions";

import "./cart-drawer.css";

export const createCartDrawer = ({ empty = false, items = 1 }) => {
  const cartDrawer = document.createElement("div");
  cartDrawer.classList.add("cart-drawer");

  const footer = createCartBottom({});
  footer.classList.add("hidden");

  const cartBody = document.createElement("div");
  cartBody.classList.add("cart-drawer__body");
  if (!empty) {
    for (let i = 0; i < items; i += 1) {
      cartBody.append(createCartProduct({}));
    }
    footer.classList.remove("hidden");
  }

  cartBody.append(createCartSuggestions({}));

  cartDrawer.append(createCartHeader({}), cartBody, footer);

  return cartDrawer;
};
