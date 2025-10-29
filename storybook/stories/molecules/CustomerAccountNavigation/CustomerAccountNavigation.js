import { createText } from "../../atoms/Text/Text";

import "./customer-account-navigation.css";

export const createCustomerAccountNavigation = () => {
  const navigation = document.createElement("nav");
  navigation.classList.add("customer-account-navigation");

  const arrow = document.createElement("div");
  arrow.classList.add("customer-account-navigation__arrow");
  arrow.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" fill="none">
        <path d="M1 0.953125L4 4.45301L7 7.95312L1 14.9531" stroke="black" stroke-width="1.5"/>
    </svg>
  `;

  const bestellungen = document.createElement("button");
  bestellungen.classList.add("customer-account-navigation__item", "isActive");

  bestellungen.prepend(
    createText({
      label: "Bestellungen",
      variant: "body-light",
      tag: "span",
    }),
    arrow.cloneNode(true)
  );

  navigation.append(bestellungen);

  const adressen = document.createElement("button");
  adressen.classList.add("customer-account-navigation__item");

  adressen.prepend(
    createText({
      label: "Adressen",
      variant: "body-light",
      tag: "span",
    }),
    arrow.cloneNode(true)
  );

  navigation.append(adressen);

  const Wishlist = document.createElement("button");
  Wishlist.classList.add("customer-account-navigation__item");

  Wishlist.prepend(
    createText({
      label: "Wishlist",
      variant: "body-light",
      tag: "span",
    }),
    arrow.cloneNode(true)
  );

  navigation.append(Wishlist);

  const Abmelden = document.createElement("a");
  Abmelden.classList.add("customer-account-navigation__item");

  Abmelden.prepend(
    createText({
      label: "Abmelden",
      variant: "body-light",
      tag: "span",
    }),
    arrow.cloneNode(true)
  );

  navigation.append(Abmelden);

  return navigation;
};
