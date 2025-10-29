import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButton } from "../../atoms/Button/Button";

import { createOrderState } from "../../atoms/OrderStates/OrderState";

import "./order.css";

export const createOrder = () => {
  const order = document.createElement("article");
  order.classList.add("order");

  const orderMobile = document.createElement("div");
  orderMobile.classList.add("order--mobile");

  const product = document.createElement("div");
  product.classList.add("order__item");

  const grid = document.createElement("div");
  grid.classList.add("order__product-grid");

  for (let index = 0; index < 4; index += 1) {
    const pic = createImage({
      srcDesktop: "ProductGallery.png",
      className: "contain",
    });
    pic.classList.add("order__image");

    grid.append(pic);
  }

  product.append(
    createText({
      label: "Produkte:",
      tag: "span",
      variant: "body-medium",
    }),
    grid
  );

  const bestell = document.createElement("div");
  bestell.classList.add("order__item");

  bestell.append(
    createText({
      label: "Bestell Nr.:",
      tag: "span",
      variant: "body-medium",
    }),
    createText({
      label: "#1049",
      tag: "span",
      variant: "body-light",
    })
  );

  const datum = document.createElement("div");
  datum.classList.add("order__item");

  datum.append(
    createText({
      label: "Datum:",
      tag: "span",
      variant: "body-medium",
    }),
    createText({
      label: "Mai 2024",
      tag: "span",
      variant: "body-light",
    })
  );

  const Zahlungsstatus = document.createElement("div");
  Zahlungsstatus.classList.add("order__item");

  Zahlungsstatus.append(
    createText({
      label: "Zahlungsstatus:",
      tag: "span",
      variant: "body-medium",
    }),
    createOrderState({ label: "Storniert" })
  );

  const Bestellstatus = document.createElement("div");
  Bestellstatus.classList.add("order__item");

  Bestellstatus.append(
    createText({
      label: "Bestellstatus:",
      tag: "span",
      variant: "body-medium",
    }),
    createText({
      label: "Nicht ausgeführt",
      tag: "span",
      variant: "body-light",
    })
  );

  const gesamt = document.createElement("div");
  gesamt.classList.add("order__item");

  gesamt.append(
    createText({
      label: "Gesamt:",
      tag: "span",
      variant: "body-medium",
    }),
    createText({
      label: "18,00€",
      tag: "span",
      variant: "body-light",
    })
  );

  orderMobile.append(
    product,
    bestell,
    datum,
    Zahlungsstatus,
    Bestellstatus,
    gesamt,
    createButton({ label: "Details anzeigen", variant: "outline-black" })
  );

  order.append(orderMobile);

  return order;
};
