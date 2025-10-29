import { createButton } from "../../atoms/Button/Button";
import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import { createListItem } from "../../molecules/ListItem/ListItem";

import "./image-with-text.css";

export const createImageWithText = ({
  heading,
  headingTag = "h2",
  headingClass = "h2",
  text,
  alignContent = "left",
  backgroundColor = "#FFF",
  imagePosition = "left",
  imageShape = "landscape",
  verlinkung = "button",
  withPaddingDesktop = true,
  withPaddingMobile = true,
  image = "/ImageWithTextDerGründer.png",
  textAlignMobile = "left",
}) => {
  const parent = document.createElement("article");
  parent.classList.add("image-with-text-parent", "page-width");

  const imageWithText = document.createElement("div");
  imageWithText.classList.add("image-with-text");

  parent.append(imageWithText);

  const picture = createImage({
    srcDesktop: image,
    className: "cover",
  });
  picture.classList.add("image-with-text__image");

  const textContent = document.createElement("div");
  textContent.classList.add("image-with-text__text");

  textContent.append(
    createText({ label: heading, tag: headingTag, variant: headingClass }),
    createText({ label: text, tag: "p", variant: "body-light" })
  );

  const hiddenContent = document.createElement("div");
  hiddenContent.classList.add("image-with-text__hidden-content");

  switch (verlinkung) {
    case "button":
      textContent.append(
        createButton({ label: "Jetzt Entdecken", href: "#", variant: "black" })
      );
      break;
    case "text":
      {
        const weiterlesen = createButton({
          label: "...weiterlesen",
          variant: "underline",
        });
        weiterlesen.classList.add("image-with-text__text--align-start");
        textContent.append(weiterlesen);
        hiddenContent.append(createListItem({}), createListItem({}));
        parent.append(hiddenContent);
        weiterlesen.addEventListener("click", () => {
          hiddenContent.style.maxHeight = `${hiddenContent.scrollHeight}px`;
          weiterlesen.classList.add("opacity-0", "pointerevents-none");
        });
        imageWithText.classList.add("image-with-text--no-bottom-padding");
      }

      break;
    default:
      break;
  }

  if (imagePosition === "right") {
    picture.classList.add("image-with-text__image--right");
  }

  if (alignContent === "right") {
    textContent.classList.add("image-with-text__text--right");
  }

  if (textAlignMobile === "center") {
    textContent.classList.add("image-with-text__text--center");
  }

  if (imageShape === "portrait") {
    picture.classList.add("image-with-text__image--portrait");
    textContent.classList.add("image-with-text__text--wider");
  }

  if (!withPaddingDesktop) {
    imageWithText.classList.add("image-with-text--remove_padding--desktop");
  }

  if (!withPaddingMobile) {
    imageWithText.classList.add("image-with-text--remove_padding--mobile");
  }

  imageWithText.append(picture, textContent);

  parent.style.backgroundColor = backgroundColor;

  return parent;
};
