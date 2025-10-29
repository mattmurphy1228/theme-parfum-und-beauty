import { createText } from "../../atoms/Text/Text";

import "./accordion-item.css";

export const createAccordionItem = ({
  item = {
    header: "Beschreibung",
    content:
      "KILIAN Woman In Gold - a fragrance as complex and radiant as the woman who wears it. The individual nuances of the perfume blend together, shimmering like filigree gold leaf, playing ingeniously with contrasts of light and dark, like a painting. Perfumer Calice Becker was inspired by the fascinating contrast between the facets of the painting, which she describes as textured and brilliant, rich and opulent. The Petal Rose Heart shows all facets of the rose. The drydown reveals the fuzziness of vanilla, enveloped by an exclusive patchouli note and Akigalawood.",
  },
}) => {
  const accordion = document.createElement("div");
  accordion.classList.add("accordion-item");

  const head = document.createElement("button");
  head.classList.add("accordion__head");

  const arrow = document.createElement("div");
  arrow.classList.add("accordion__arrow");
  arrow.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="51" height="51" viewBox="0 0 51 51" fill="none">
            <path d="M18.5996 22.999L25.2996 29.6992L31.9998 22.999" stroke="black"/>
        </svg>
    `;

  head.append(
    createText({ label: item.header, tag: "span", variant: "h4" }),
    arrow
  );

  accordion.append(head);

  const content = document.createElement("div");
  content.classList.add("accordion__content");
  content.append(
    createText({ label: item.content, tag: "p", variant: "body-light" })
  );

  accordion.append(content);

  head.addEventListener("click", () => {
    if (accordion.classList.contains("isOpen")) {
      content.style.maxHeight = `0`;
      accordion.classList.remove("isOpen");
    } else {
      content.style.maxHeight = `${content.scrollHeight}px`;
      accordion.classList.add("isOpen");
      const eventOpen = new CustomEvent("openAccordionItem", {
        bubbles: true,
        detail: accordion,
      });
      accordion.dispatchEvent(eventOpen);
    }
  });

  return accordion;
};
