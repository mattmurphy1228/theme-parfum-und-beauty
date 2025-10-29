import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./blog-card.css";

export const createBlogCard = ({
  title = "Düfte für morgen",
  text = "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.",
  image = "/BlogCardBase.png",
  size = "normal",
  linkText = "story lesen",
  upperHeading = "",
  onSection = false,
}) => {
  const blogCard = document.createElement("article");
  blogCard.classList.add("blog-card");

  const picture = createImage({ srcDesktop: image, className: "cover" });
  picture.classList.add("blog-card__image");

  const content = document.createElement("div");
  content.classList.add("blog-card__content");

  const headings = document.createElement("div");
  if (size === "normal") {
    const headingMobile = createText({
      label: title,
      variant: "h2",
      tag: "h2",
    });
    headingMobile.classList.add("blog-card__heading--mobile");
    const headingDesktop = createText({
      label: title,
      variant: "h3",
      tag: "h3",
    });
    headingDesktop.classList.add("blog-card__heading--desktop");
    headings.append(headingMobile, headingDesktop);
  } else {
    headings.append(createText({ label: title, variant: "h2", tag: "h2" }));
  }

  if (size === "large") {
    picture.classList.add("blog-card__image--large");
    content.classList.add("blog-card__content--large");
  }

  if (upperHeading !== "") {
    content.append(
      createText({ label: upperHeading, variant: "h4", tag: "h4" }),
      headings,
      createText({ label: text, variant: "body-light", tag: "p" }),
      createButton({
        label: linkText,
        href: "#",
        variant: "underline-link",
        noStretchMobile: true,
      })
    );
  } else {
    content.append(
      headings,
      createText({ label: text, variant: "body-light", tag: "p" }),
      createButton({
        label: linkText,
        href: "#",
        variant: "underline-link",
        noStretchMobile: true,
      })
    );
  }

  if (onSection) {
    picture.classList.add("blog-card__image--section");
    content.classList.add("blog-card__content--section");
  }

  blogCard.append(picture, content);

  return blogCard;
};
