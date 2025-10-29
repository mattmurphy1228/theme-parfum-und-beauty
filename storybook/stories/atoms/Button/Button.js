import "./button.css";

export const createButton = ({
  label = "",
  variant = "black",
  size = "small",
  isDisabled = false,
  href = "",
  noStretchMobile = false,
  icon = "",
}) => {
  const buttonElement = document.createElement(href ? "a" : "button");

  if (href) {
    buttonElement.href = href;
  }

  if (icon !== "") {
    const pic = document.createElement("img");
    pic.src = icon;
    buttonElement.append(pic);
    buttonElement.classList.add("button-function");
    return buttonElement;
  }

  buttonElement.classList.add("button");
  buttonElement.innerText = label;

  const variantClassMap = {
    black: "button--black",
    white: "button--white",
    "outline-black": "button--outline-black",
    "outline-white": "button--outline-white",
    underline: "button--underline",
    "underline-link": "button--underline-link",
    "underline-link-white": "button--underline-link-white",
  };

  if (variantClassMap[variant]) {
    buttonElement.classList.add(variantClassMap[variant]);
  }

  const sizeClassMap = {
    small: "button--small",
    large: "button--large",
  };

  if (sizeClassMap[size]) {
    buttonElement.classList.add(sizeClassMap[size]);
  }

  if (isDisabled) {
    buttonElement.disabled = true;
  }

  if (noStretchMobile) {
    buttonElement.classList.add("button--no-stretch");
  }

  return buttonElement;
};
