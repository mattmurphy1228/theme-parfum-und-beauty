// import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./heading-text-image.css";

export const createHeadingTextImage = ({
  title = "Luxusverpackung für Premiumproduckte!",
  image = "/StoreInfoImg1.png",
  text = "Ob als Geschenk, oder für Sie selbst. Mit unseren liebevoll und handverpackten Produkte schaffen wir ein großartiges Unboxing Erlebnis.",
}) => {
  const parent = document.createElement("article");
  parent.classList.add("heading-text-image");

  const textContainer = document.createElement("div");
  textContainer.classList.add("heading-text-image__text");

  const picture = createImage({ srcDesktop: image, className: "cover" });
  picture.classList.add("heading-text-image__image");

  textContainer.append(
    createText({ label: title, variant: "h3", tag: "h3" }),
    createText({ label: text, variant: "body-light", tag: "p" })
  );

  parent.append(textContainer, picture);

  return parent;
};
