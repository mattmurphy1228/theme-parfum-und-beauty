import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createStandardTextWithLink } from "../StandardTextWithLink/StandardTextWithLink";

import "./collection-card.css";

export const createCollectionCard = ({
  title = "Parfums",
  image = "/CollectionImage.png",
  vendorCollection = false,
}) => {
  const collectionCard = document.createElement("article");
  collectionCard.classList.add("collection-card");

  const collectionImage = createImage({
    srcDesktop: image,
    className: "cover",
  });
  collectionImage.classList.add("collection-card__image");

  const collectionImageLink = document.createElement("a");
  collectionImageLink.href = "#";
  collectionImageLink.append(collectionImage);

  if (vendorCollection) {
    collectionCard.classList.add("collection-card--vendor");
    collectionImage.classList.add("collection-card__image--vendor");
    collectionCard.append(
      collectionImageLink,
      createStandardTextWithLink({ title: title, lessGap: false })
    );
    return collectionCard;
  }

  collectionCard.append(
    collectionImageLink,
    createButton({ label: title, variant: "underline-link", href: "#" })
  );

  return collectionCard;
};
