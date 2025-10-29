import { createText } from "../../atoms/Text/Text";
import "./offer-bar.css";

export const createOfferBar = ({
  text = "Neu eingetroffen KILIAN. ",
  link = "Jetzt mehr erfahren!",
}) => {
  const offerBar = document.createElement("section");
  offerBar.classList.add("offer-bar");

  const offerBarContent = document.createElement("div");
  offerBarContent.classList.add("offer-bar-content", "page-width");

  const textContent = document.createElement("div");
  const linkSpan = document.createElement("a");
  linkSpan.href = "#";

  linkSpan.append(
    createText({ label: link, variant: "body-medium", tag: "span" })
  );

  textContent.append(
    createText({ label: text, variant: "body-light", tag: "span" }),
    linkSpan
  );

  offerBarContent.append(textContent);
  offerBar.append(offerBarContent);
  return offerBar;
};
