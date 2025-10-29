import { createButton } from "../../atoms/Button/Button";
import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./herren-text-with-image.css";

export const createHerrenTextWithImage = ({
  image = "/herrenSection.png",
  heading = "Haar und Baartpflege",
  text = "Von der Stammzellenforschung zu preisgekrönter Hautpflege! Dr. Augustinus Bader war beheimatet in der Biomedizin. Mit seiner innovativen Stammzellenforschung eroberte er die Beauty-Welt und erschuf eine der größten Doktor-Brands aus Deutschland. Lesen Sie hier die Entstehungsgeschichte der Marke.",
  imagePosition = "left",
  floatingHeading = "INSPIRATION",
  textOnImageTop = "Mach dir",
  textOnImageBottom = "Dein zuhause",
  istextOnImagePositionTop = false,
  istextOnImagePositionLeft = false,
  lessPaddingBottom = false,
  lessPaddingTop = false,
}) => {
  const parent = document.createElement("article");
  parent.classList.add("herren-text-with-image--parent");

  const imageWithText = document.createElement("div");
  imageWithText.classList.add("herren-text-with-image", "page-width");

  parent.append(imageWithText);

  const picture = createImage({
    srcDesktop: image,
    className: "cover",
  });
  picture.classList.add("herren-text-with-image__image");

  if (floatingHeading !== "") {
    const floatHead = createText({
      label: floatingHeading,
      tag: "h1",
      variant: "h1",
      color: "white",
      textAlign: "center",
    });
    floatHead.classList.add("herren-text-with-image__floating-heading");
    imageWithText.classList.add("herren-text-with-image--floating-heading");
    picture.append(floatHead);
  }

  if (textOnImageTop !== "") {
    const container = document.createElement("div");
    container.classList.add("herren-text-with-image__banner-heading-container");

    const upper = document.createElement("div");
    upper.classList.add("herren-text-with-image__banner-heading");
    upper.append(
      createText({
        label: textOnImageTop,
        tag: "span",
        variant: "body-medium",
        color: "white",
        upperCase: true,
      })
    );

    const bottom = document.createElement("div");
    bottom.classList.add("herren-text-with-image__banner-heading");
    bottom.append(
      createText({
        label: textOnImageBottom,
        tag: "span",
        variant: "body-medium",
        color: "white",
        upperCase: true,
      })
    );

    container.append(upper, bottom);

    if (!istextOnImagePositionTop) {
      container.classList.add(
        "herren-text-with-image__banner-heading-container--bottom"
      );
    }

    if (!istextOnImagePositionLeft) {
      container.classList.add(
        "herren-text-with-image__banner-heading-container--right"
      );
    }

    picture.append(container);
  }

  const textContent = document.createElement("div");
  textContent.classList.add("herren-text-with-image__content");

  textContent.append(
    createText({ label: heading, tag: "h2", variant: "h2", color: "white" }),
    createText({
      label: text,
      tag: "p",
      variant: "body-light",
      color: "white",
    }),
    createButton({ label: "shoppen", variant: "underline-link-white" })
  );

  if (imagePosition === "right") {
    picture.classList.add("herren-text-with-image__image--right");
    textContent.classList.add("herren-text-with-image__content--right");
  }

  if (lessPaddingBottom) {
    imageWithText.classList.add("herren-text-with-image--less-padding-bottom");
  }

  if (lessPaddingTop) {
    imageWithText.classList.add("herren-text-with-image--less-padding-top");
  }

  imageWithText.append(picture, textContent);

  return parent;
};
