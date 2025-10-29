import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";
import "./CallToAction.css";

const CallToAction = ({ text, buttonText }) => {
  const callToAction = document.createElement("div");
  callToAction.classList.add("call-to-action");

  const textElem = createText({
    tag: "p",
    label: text,
    variant: "body-light",
    color: "black",
  });

  const button = createButton({
    label: buttonText,
    variant: "black",
    href: "#",
  });

  callToAction.appendChild(textElem);
  callToAction.appendChild(button);

  return callToAction;
};

export default CallToAction;
