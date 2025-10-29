import "./accordion.css";
import { createAccordionItem } from "../../molecules/AccordionItem/AccordionItem";

export const createAccordion = ({
  items = [
    {
      header: "Beschreibung",
      content:
        "KILIAN Woman In Gold - a fragrance as complex and radiant as the woman who wears it. The individual nuances of the perfume blend together, shimmering like filigree gold leaf, playing ingeniously with contrasts of light and dark, like a painting. Perfumer Calice Becker was inspired by the fascinating contrast between the facets of the painting, which she describes as textured and brilliant, rich and opulent. The Petal Rose Heart shows all facets of the rose. The drydown reveals the fuzziness of vanilla, enveloped by an exclusive patchouli note and Akigalawood.",
    },
    {
      header: "Allgemein",
      content:
        "KILIAN Woman In Gold - a fragrance as complex and radiant as the woman who wears it. The individual nuances of the perfume blend together, shimmering like filigree gold leaf, playing ingeniously with contrasts of light and dark, like a painting. Perfumer Calice Becker was inspired by the fascinating contrast between the facets of the painting, which she describes as textured and brilliant, rich and opulent. The Petal Rose Heart shows all facets of the rose. The drydown reveals the fuzziness of vanilla, enveloped by an exclusive patchouli note and Akigalawood.",
    },
  ],
}) => {
  const accordion = document.createElement("div");
  accordion.classList.add("accordion");

  items.forEach((item) => {
    accordion.append(createAccordionItem({ item: item }));
  });

  accordion.addEventListener("openAccordionItem", (e) => {
    [...accordion.children].forEach((child) => {
      if (!child.isEqualNode(e.detail)) {
        if (child.classList.contains("isOpen")) {
          child.querySelector(".accordion__head").click();
        }
      }
    });
  });

  return accordion;
};
