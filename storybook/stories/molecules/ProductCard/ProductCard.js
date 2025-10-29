import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import { createBadge } from "../../atoms/Badge/Badge";

import "./product-card.css";

export const createProductCard = ({
  productImage = "/ProductCardImage.png",
  productBrand = "HISTOIRES DE PARFUMS",
  productTitle = "L’Eau Papier Limited Edition",
  productPrice = "138 €",
  productBadge = "bestesller",
  productIcon = true,
  mobileLarge = false,
}) => {
  const productCard = document.createElement("a");
  productCard.href = "#";
  productCard.classList.add("product-card");

  const picture = createImage({
    srcDesktop: productImage,
    className: "cover",
  });
  picture.classList.add("product-card__image");

  if (mobileLarge) {
    productCard.classList.add("product-card--large");
  }

  const badgeHolder = document.createElement("div");
  badgeHolder.classList.add("product-card__badge-holder");

  if (productBadge !== "") {
    badgeHolder.append(createBadge({ variant: productBadge }));
  }

  const infoHolder = document.createElement("div");
  infoHolder.classList.add("product-card__info");

  infoHolder.append(
    createText({
      label: productBrand,
      tag: "span",
      variant: "body-black",
      upperCase: true,
    }),
    createText({ label: productTitle, tag: "span", variant: "body-light" }),
    createText({ label: productPrice, tag: "span", variant: "body-black" })
  );

  productCard.append(picture, badgeHolder, infoHolder);

  if (productIcon) {
    const iconHolder = document.createElement("div");
    iconHolder.classList.add("product-card__icon-holder");
    iconHolder.append(
      createImage({ srcDesktop: "/icon-approved.svg", className: "contain" })
    );
    productCard.append(iconHolder);
  }

  return productCard;
};
