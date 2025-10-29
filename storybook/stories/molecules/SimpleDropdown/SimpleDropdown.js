import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import "./simple-dropdown.css";

export const createSimpleDropdown = ({
  dropdownHead = "Deutsch",
  dropdownItems = ["Französisch", "Englisch"],
  onClick = false,
}) => {
  const simpleDropdown = document.createElement("div");

  if (onClick) {
    simpleDropdown.classList.add("dropdown--click");
  } else {
    simpleDropdown.classList.add("dropdown");
  }
  const head = document.createElement("button");

  head.append(
    createText({
      label: dropdownHead,
      tag: "span",
      variant: "body-light",
    }),
    createImage({ srcDesktop: "/icon-arrowDown.svg", className: "contain" })
  );

  if (onClick) {
    head.classList.add("dropdown-head--click");
  } else {
    head.classList.add("dropdown-head");
  }

  const dropdownContent = document.createElement("div");
  if (onClick) {
    dropdownContent.classList.add("dropdown-content--click");
  } else {
    dropdownContent.classList.add("dropdown-content");
  }

  if (onClick) {
    dropdownItems.forEach((item) => {
      const btn = document.createElement("button");
      btn.append(
        createText({ label: item, variant: "body-light", tag: "span" })
      );
      btn.classList.add("dropdown-item");
      dropdownContent.append(btn);
    });
  } else {
    dropdownItems.forEach((item) => {
      const link = document.createElement("a");
      link.href = "#";
      link.append(
        createText({ label: item, variant: "body-light", tag: "span" })
      );
      link.classList.add("dropdown-item");
      dropdownContent.append(link);
    });
  }

  simpleDropdown.append(head, dropdownContent);

  return simpleDropdown;
};
