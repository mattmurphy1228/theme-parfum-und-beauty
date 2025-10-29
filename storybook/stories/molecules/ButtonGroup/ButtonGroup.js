import { createButton } from "../../atoms/Button/Button";
import "./button-group.css";

export const createButtonGroup = ({
  buttons = [],
  gap = "16px",
  role = "",
  ariaLabel = "",
  justifyContent = "flex-start",
}) => {
  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("button-group");
  buttonGroup.style.setProperty("--gap", gap);
  buttonGroup.style.setProperty("--justify-content", justifyContent);

  if (role) {
    buttonGroup.setAttribute("role", role);
  }
  
  if (ariaLabel) {
    buttonGroup.setAttribute("aria-label", ariaLabel);
  }

  buttons.forEach(({ label, link, variant = "white" }) => {
    const button = createButton({
      label,
      link,
      variant,
      href: link,
    });
    buttonGroup.appendChild(button);
  });

  return buttonGroup;
};
