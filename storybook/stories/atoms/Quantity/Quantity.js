import { quantitySelectorFunctionality } from "./QuantitySelectorModule";

import "./quantity.css";

export const createQuantity = ({ amount = 1, onPdp = false }) => {
  const quantitySelector = document.createElement("div");
  quantitySelector.classList.add("quantity-selector");
  if (onPdp) {
    quantitySelector.classList.add("quantity-selector--pdp");
  }

  const minus = document.createElement("button");
  minus.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="2" viewBox="0 0 12 2" fill="none">
  <path d="M0.5 1H11.5" stroke="#CCCCCC" stroke-width="2" />
</svg>
  `;
  minus.classList.add("quantity-selector__square");

  const plus = document.createElement("button");
  plus.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
  <path d="M0.5 6H11.5" stroke="black" stroke-width="2" />
  <path d="M6 0.5L6 11.5" stroke="black" stroke-width="2" />
</svg>
  `;
  plus.classList.add("quantity-selector__square");

  const quantity = document.createElement("input");
  quantity.type = "number";
  quantity.value = amount;
  quantity.min = 1;
  quantity.step = 1;
  const quantityContainer = document.createElement("div");
  quantityContainer.classList.add("quantity-selector__square");
  quantityContainer.append(quantity);

  if (amount === 1) {
    minus.disabled = true;
  }

  quantitySelector.append(minus, quantityContainer, plus);

  quantitySelectorFunctionality(minus, plus, quantity);

  return quantitySelector;
};
