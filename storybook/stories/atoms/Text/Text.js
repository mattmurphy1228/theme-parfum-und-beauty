import "./text.css";

export const createText = ({
  label = "",
  tag = "p",
  variant = "body-black",
  color = "black",
  upperCase = false,
  underline = false,
  textAlign = "left",
  classNames = [],
}) => {
  const textElem = document.createElement(tag);
  textElem.classList.add("text");
  textElem.innerHTML = label;
  textElem.classList.add(variant);
  textElem.classList.add(...classNames);

  const colorClassMap = {
    black: "text-black",
    white: "text-white",
    "dark-gray": "text-dark-gray",
    "light-gray": "text-light-gray",
    "medium-gray": "text-medium-gray",
  };

  if (colorClassMap[color]) {
    textElem.classList.add(colorClassMap[color]);
  }

  if (upperCase) {
    textElem.classList.add("text--uppercase");
  }

  if (underline) {
    textElem.classList.add("text--underline");
  }

  switch (textAlign) {
    case "center":
      textElem.classList.add("text--center");
      break;
    case "right":
      textElem.classList.add("text--right");
      break;

    default:
      break;
  }

  return textElem;
};
