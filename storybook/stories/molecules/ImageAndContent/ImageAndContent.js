import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";
import SimpleImage from "../../atoms/SimpleImage/SimpleImage";
import "./ImageAndContent.css";
import { formatDateToISO } from "../../../utils/componentUtils";

const ImageAndContent = ({
  src,
  date,
  tagline,
  heading,
  buttonText,
  callToActionText,
  isImageOverlapping = true
}) => {
  const imageAndContentElem = document.createElement("div");
  imageAndContentElem.classList.add("image-and-content");

  if (!isImageOverlapping) {
    imageAndContentElem.classList.add("image-and-content--overlapping");
  }

  const imageElem = SimpleImage({
    src,
  });
  imageElem.classList.add("image-and-content__image");

  const contentWrapper = document.createElement("div");
  contentWrapper.classList.add("image-and-content__content-wrapper");

  const contentElem = document.createElement("div");
  contentElem.classList.add("image-and-content__content");

  const dateElem = createText({
    tag: "time",
    label: date,
    variant: "body-medium",
    color: "dark-gray",
  });
  dateElem.setAttribute("datetime", formatDateToISO(date));
  dateElem.classList.add("image-and-content__date");

  const taglineElem = createText({
    tag: "span",
    label: tagline,
    variant: "h4",
    color: "black",
  });
  taglineElem.classList.add("image-and-content__tagline");

  const headingElem = createText({
    tag: "h1",
    label: heading,
    variant: "h2",
    color: "black",
  });
  headingElem.classList.add("image-and-content__heading");

  const textElem = createText({
    tag: "p",
    label: callToActionText,
    variant: "body-light",
    color: "black",
  });
  textElem.classList.add("image-and-content__text");

  const button = createButton({
    label: buttonText,
    variant: "black",
    href: "#",
  });
  button.classList.add("image-and-content__button");

  contentElem.appendChild(dateElem);
  contentElem.appendChild(taglineElem);
  contentElem.appendChild(headingElem);
  contentElem.appendChild(textElem);
  contentElem.appendChild(button);

  contentWrapper.appendChild(contentElem);

  imageAndContentElem.appendChild(imageElem);
  imageAndContentElem.appendChild(contentWrapper);

  return imageAndContentElem;
};

export default ImageAndContent;
