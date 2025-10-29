import { createOrder } from "../../molecules/Order/Order";
import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";

import { createOrderState } from "../../atoms/OrderStates/OrderState";

import "./orders.css";

export const createOrders = () => {
  const orders = document.createElement("section");
  orders.classList.add("orders");

  const header = document.createElement("button");
  header.classList.add("orders__header");

  const backSvg = document.createElement("div");
  backSvg.classList.add("orders__header-svg");

  backSvg.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" fill="none">
    <path d="M7 14.9531L4 11.4532L1 7.95313L7 0.953126" stroke="black" stroke-width="1.5"/>
  </svg>
  `;

  header.append(
    backSvg,
    createText({
      label: "Bestellung",
      variant: "h2",
      tag: "h2",
    })
  );

  const ordersContent = document.createElement("div");
  ordersContent.classList.add("orders__content");

  ordersContent.append(createOrder(), createOrder());

  orders.append(header, ordersContent);

  const grid = document.createElement("header");
  grid.classList.add("orders__grid");

  grid.append(
    createText({
      label: "Produkte",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Bestell Nr.",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Datum",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Zahlungsstatus",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Bestellstatus",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Gesamt",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Aktion",
      variant: "body-black",
      tag: "span",
    })
  );

  const productGrid = document.createElement("div");
  productGrid.classList.add("order__product-grid");

  for (let index = 0; index < 4; index += 1) {
    const pic = createImage({
      srcDesktop: "ProductGallery.png",
      className: "contain",
    });
    pic.classList.add("order__image");

    productGrid.append(pic);
  }

  grid.append(
    productGrid,
    createText({
      label: "#1049",
      variant: "body-light",
      tag: "span",
      underline: true,
    }),
    createText({
      label: "7. Mai 2024",
      variant: "body-light",
      tag: "span",
    }),
    createOrderState({ label: "Bezahlt" }),
    createText({
      label: "Nicht ausgeführt",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "180€",
      variant: "body-light",
      tag: "span",
    }),
    createButton({ label: "details anzeigen", variant: "outline-black" }),
    productGrid.cloneNode(true),
    createText({
      label: "#1049",
      variant: "body-light",
      tag: "span",
      underline: true,
    }),
    createText({
      label: "7. Mai 2024",
      variant: "body-light",
      tag: "span",
    }),
    createOrderState({ label: "Bezahlt" }),
    createText({
      label: "Nicht ausgeführt",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "180€",
      variant: "body-light",
      tag: "span",
    }),
    createButton({ label: "details anzeigen", variant: "outline-black" })
  );

  orders.append(grid);

  return orders;
};
