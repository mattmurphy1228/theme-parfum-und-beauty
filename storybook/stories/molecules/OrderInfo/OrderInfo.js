import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButton } from "../../atoms/Button/Button";

import { createAddress } from "../Address/Address";
import { createOrderState } from "../../atoms/OrderStates/OrderState";

import "./order-info.css";

export const createOrderInfo = () => {
  const orderInfo = document.createElement("section");
  orderInfo.classList.add("order-info");

  const orderInfoMobile = document.createElement("div");
  orderInfo.append(orderInfoMobile);

  orderInfoMobile.classList.add("order-info--mobile");

  const header = document.createElement("button");
  header.classList.add("order-info__header");

  const backSvg = document.createElement("div");
  backSvg.classList.add("order-info__header-svg");

  backSvg.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" fill="none">
    <path d="M7 14.9531L4 11.4532L1 7.95313L7 0.953126" stroke="black" stroke-width="1.5"/>
  </svg>
  `;

  header.append(
    backSvg,
    createText({
      label: "Bestell NR. #1049",
      variant: "h4",
      tag: "h4",
    })
  );

  const order = document.createElement("div");
  order.classList.add("order-info__order");

  const orderState = document.createElement("div");
  orderState.classList.add("order-info__state");

  bestellt(orderState);
  storniert(orderState);
  grund(orderState);

  const gesamt = document.createElement("div");
  gesamt.classList.add("order-info__total");

  gesamt.append(
    createText({
      label: "Gesamt",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "18,54€",
      variant: "body-black",
      tag: "span",
    })
  );

  const addresses = document.createElement("div");
  addresses.classList.add("order-info__addresses");

  const address1 = document.createElement("div");
  address1.classList.add("order-info__address");
  address1.append(
    createText({
      label: "Rechnungsadresse",
      variant: "h4",
      tag: "h4",
    })
  );

  const zahlungStatus = document.createElement("div");
  zahlungStatus.classList.add("order-info__state-item");

  zahlungStatus.append(
    createText({
      label: "Zahlungsstatus:",
      variant: "body-medium",
      tag: "span",
    }),
    createOrderState({ label: "Storniert" })
  );

  address1.append(zahlungStatus, createAddress({}));

  const address2 = document.createElement("div");
  address2.classList.add("order-info__address");
  address2.append(
    createText({
      label: "Lieferanschrift",
      variant: "h4",
      tag: "h4",
    })
  );

  const bestellstatus = document.createElement("div");
  bestellstatus.classList.add("order-info__state-item");

  bestellstatus.append(
    createText({
      label: "Bestellstatus:",
      variant: "body-medium",
      tag: "span",
    }),
    createText({
      label: "Nicht ausgeführt",
      variant: "body-light",
      tag: "span",
    })
  );

  address2.append(bestellstatus, createAddress({}));

  order.append(orderState, createProducts(), money(), gesamt);

  addresses.append(address1, address2);

  orderInfoMobile.append(
    header,
    order,
    createButton({ label: "erneut bestellen" }),
    addresses
  );

  const orderInfoDesktop = document.createElement("div");
  orderInfoDesktop.classList.add("order-info--desktop");

  orderInfoDesktop.innerHTML = `
  <button class="order-info__header">
  <div class="order-info__header-svg">
    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" fill="none">
      <path d="M7 14.9531L4 11.4532L1 7.95313L7 0.953126" stroke="black" stroke-width="1.5"></path>
    </svg>
  </div>
  <h4 class="h4 text-black">Bestell NR. #1049</h4>
</button>
<div class="order-info__layout">
  <div class="order-info__left-side">
    <div class="order-info__left-side-header">
      <div class="order-info__state">
        <div class="order-info__state-item"><span class="body-medium text-black">Bestellt am:</span><span class="body-light text-black">Mai 2024 um 21:39</span></div>
        <div class="order-info__state-item"><span class="body-medium text-black">Bestellung storniert am:</span><span class="body-light text-black">Mai 2024 um 22:15</span></div>
        <div class="order-info__state-item"><span class="body-medium text-black">Grund:</span><span class="body-light text-black">Bestellung vom Kunden geändert/storniert</span></div>
      </div>
      <button class="button button--black button--small">erneut bestellen</button>
    </div>
    <div class="order-info__desktop-products">
      <span class="body-black text-black order-info__desktop-product-first">Produkt</span>
      <span class="body-black text-black">Preis</span>
      <span class="body-black text-black">Menge</span>
      <span class="body-black text-black order-info__desktop-product-last">Gesamt</span>
      <a class="order-info__desktop-product order-info__desktop-product-first">
        <picture class="order-info__product-image"><img src="ProductGallery.png" alt="" class="contain"></picture>
        <div class="order-info__product-info">
          <span class="body-black text-black text--uppercase">Kilian Paris</span>
          <span class="body-light text-black">Woman in Gold</span>
        </div>
      </a>
      <span class="body-light text-black">138€</span>
      <span class="body-light text-black text-center">1</span>
      <span class="body-light text-black order-info__desktop-product-last">138€</span>
      <a class="order-info__desktop-product">
        <picture class="order-info__product-image"><img src="ProductGallery.png" alt="" class="contain"></picture>
        <div class="order-info__product-info">
          <span class="body-black text-black text--uppercase">Kilian Paris</span>
          <span class="body-light text-black">Woman in Gold</span>
        </div>
      </a>
      <span class="body-light text-black">138€</span>
      <span class="body-light text-black">1</span>
      <span class="body-light text-black order-info__desktop-product-last">138€</span>
    </div>
    <div class="order-info__desktop-summe">
      <div class="order-info__desktop-summe-item">
        <span class="body-light text-black">Zwischensumme:</span>
        <span class="body-light text-black text--right">1€</span>
      </div>
      <div class="order-info__desktop-summe-item">
        <span class="body-light text-black">Versand (Standard)</span>
        <span class="body-light text-black text--right">2€</span>
      </div>
      <div class="order-info__desktop-summe-item">
        <span class="body-light text-black">Steuer (DE MwSt. 19%)</span>
        <span class="body-light text-black text--right">1€</span>
      </div>
    </div>
    <div class="order-info__total">
      <span class="body-black text-black">Gesamt</span>
      <span class="body-black text-black text--right">100€</span>
    </div>
  </div>
  <div class="order-info__addresses">
    <div class="order-info__address">
      <h4 class="h4 text-black">Rechnungsadresse</h4>
      <div class="order-info__state-item"><span class="body-medium text-black">Zahlungsstatus:</span>
        <div class="order-state order-state--storniert">
    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="9" viewBox="0 0 8 9" fill="none">
        <circle cx="4" cy="4.27808" r="4" fill="black"></circle>
    </svg>
    <span class="body-medium">Storniert</span>
    </div>
      </div>
      <address class="address"><span class="body-black text-black">Andreas Erdmann</span><span class="body-light text-black">Berliner Promenade 1-2</span><span class="body-light text-black">12345 Saarbrücken</span><span class="body-light text-black">Deutschland</span></address>
    </div>
    <div class="order-info__address">
      <h4 class="h4 text-black">Lieferanschrift</h4>
      <div class="order-info__state-item"><span class="body-medium text-black">Bestellstatus:</span><span class="body-light text-black">Nicht ausgeführt</span></div>
      <address class="address"><span class="body-black text-black">Andreas Erdmann</span><span class="body-light text-black">Berliner Promenade 1-2</span><span class="body-light text-black">12345 Saarbrücken</span><span class="body-light text-black">Deutschland</span></address>
    </div>
  </div>
</div>
  `;

  orderInfo.append(orderInfoDesktop);
  return orderInfo;
};

function bestellt(parent) {
  const item = document.createElement("div");
  item.classList.add("order-info__state-item");

  item.append(
    createText({
      label: "Bestellt am:",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Mai 2024 um 21:39",
      variant: "body-light",
      tag: "span",
    })
  );

  parent.append(item);
}

function storniert(parent) {
  const item = document.createElement("div");
  item.classList.add("order-info__state-item");

  item.append(
    createText({
      label: "Bestellung storniert am:",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Mai 2024 um 22:15",
      variant: "body-light",
      tag: "span",
    })
  );

  parent.append(item);
}

function grund(parent) {
  const item = document.createElement("div");
  item.classList.add("order-info__state-item");

  item.append(
    createText({
      label: "Grund:",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Bestellung vom Kunden geändert/storniert",
      variant: "body-light",
      tag: "span",
    })
  );

  parent.append(item);
}

function createProducts() {
  const products = document.createElement("div");
  products.classList.add("order-info__products");

  const product = document.createElement("a");
  product.classList.add("order-info__product");

  const pic = createImage({
    srcDesktop: "ProductGallery.png",
    className: "contain",
  });
  pic.classList.add("order-info__product-image");

  const title = document.createElement("div");
  title.classList.add("order-info__product-info");
  title.append(
    createText({
      label: "Kilian Paris",
      tag: "span",
      variant: "body-black",
      upperCase: true,
    }),
    createText({
      label: "Woman in Gold",
      tag: "span",
      variant: "body-light",
    })
  );

  const prices = document.createElement("div");
  prices.classList.add("order-info__product-info");
  prices.append(
    createText({
      label: "16,99€",
      tag: "span",
      variant: "body-light",
    }),
    createText({
      label: "x1",
      tag: "span",
      variant: "body-light",
    })
  );

  product.append(pic, title, prices);

  products.append(product.cloneNode(true), product.cloneNode(true));

  return products;
}

function money() {
  const moneyHolder = document.createElement("div");
  moneyHolder.classList.add("order-info__price");

  const zwischen = document.createElement("div");
  zwischen.classList.add("order-info__state-item");
  zwischen.append(
    createText({
      label: "Zwischensumme:",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "16,99€",
      variant: "body-light",
      tag: "span",
    })
  );

  const versand = document.createElement("div");
  versand.classList.add("order-info__state-item");
  versand.append(
    createText({
      label: "Versand:<br>(Standard)",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "4,94€",
      variant: "body-light",
      tag: "span",
    })
  );

  const steuer = document.createElement("div");
  steuer.classList.add("order-info__state-item");
  steuer.append(
    createText({
      label: "Steuer:<br>(DE MwSt 19%)",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "2,94€",
      variant: "body-light",
      tag: "span",
    })
  );

  moneyHolder.append(zwischen, versand, steuer);

  return moneyHolder;
}
