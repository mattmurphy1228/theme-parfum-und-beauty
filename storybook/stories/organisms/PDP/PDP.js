import { createProductGallery } from "../../molecules/ProductGallery/ProductGallery";
import { createProductInfo } from "../../molecules/ProductInfo/ProductInfo";
import { createAccordion } from "../Accordion/Accordion";
import { createCartSuggestions } from "../../molecules/CartSuggestions/CartSuggestions";
import { createBuyGroupPDP } from "../../molecules/BuyGroupPDP/BuyGroupPDP";
import { createPDPUsps } from "../../molecules/PDPUsps/PDPUsps";

import "./pdp.css";
import { createText } from "../../atoms/Text/Text";

export const createPDP = ({ availability = "available" }) => {
  const desktopBread = createText({
    label: "Parfums  /  Eau De Toilette",
    variant: "body-light",
    tag: "span",
    color: "dark-gray",
  });
  desktopBread.classList.add("pdp__desktop-bread");
  const mobileBread = createText({
    label: "Parfums  /  Eau De Toilette",
    variant: "body-light",
    tag: "span",
    color: "dark-gray",
  });
  mobileBread.classList.add("pdp__mobile-bread");

  const pdp = document.createElement("section");
  pdp.classList.add("pdp", "page-width");
  pdp.append(mobileBread);

  const left = document.createElement("div");
  left.classList.add("pdp__left-side");

  left.append(createProductGallery({}));

  const right = document.createElement("div");
  right.classList.add("pdp__right-side");

  right.append(
    desktopBread,
    createProductInfo({}),
    createBuyGroupPDP({ availability: availability }),
    createPDPUsps({})
  );

  const accordion = document.createElement("div");
  accordion.classList.add("pdp__extra-item");
  accordion.append(createAccordion({}));

  const suggestions = document.createElement("div");
  suggestions.classList.add("pdp__extra-item");
  suggestions.append(createCartSuggestions({ onPdp: true }));

  right.append(accordion, suggestions);

  pdp.append(left, right);
  return pdp;
};
