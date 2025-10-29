// import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./visit-store.css";

export const createVisitStore = ({
  title = "Visit our store",
  image = "/StoreInfoImg2.png",
}) => {
  const parent = document.createElement("article");
  parent.classList.add("visit-store");

  const textContainer = document.createElement("div");
  textContainer.classList.add("visit-store__text");

  const picture = createImage({ srcDesktop: image, className: "cover" });
  picture.classList.add("visit-store__image");

  const openingTimes = document.createElement("div");
  openingTimes.classList.add("visit-store__text-layout");
  openingTimes.innerHTML = `
    <span class="body-medium">Öffnungszeiten</span>
    <span class="body-light"><span class="body-medium visit-store__text-layout--span-margin">Mo</span>10:00 - 17:00 Uhr</span>
    <span class="body-light"><span class="body-medium visit-store__text-layout--span-margin">Di - Fr</span>10:00 - 17:00 Uhr</span>
    <span class="body-light"><span class="body-medium visit-store__text-layout--span-margin">Sa</span>10:00 - 17:00 Uhr</span>
  `;

  textContainer.append(
    createText({ label: title, variant: "h3", tag: "h3" }),
    createText({
      label: "Zum Quellenpark 21 <br> 65812 Bad Soden am Taunus",
      variant: "body-light",
      tag: "p",
    }),
    openingTimes,
    createText({
      label: "+49 6196 766 8264",
      variant: "telefon-text",
      tag: "span",
    }),
    createButton({ label: "Mehr erfahren", href: "#" })
  );

  parent.append(textContainer, picture);

  return parent;
};
