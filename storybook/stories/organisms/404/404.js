import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";

import "./not-found.css";

export const create404 = () => {
  const four = document.createElement("section");
  four.classList.add("not-found");

  const pic = createImage({
    srcDesktop: "/404NotFound.png",
    className: "cover",
  });
  pic.classList.add("not-found__image");

  const content = document.createElement("div");
  content.classList.add("not-found__content");

  content.append(
    createText({
      label: "404: Seite nicht gefunden",
      tag: "h2",
      variant: "h2",
    }),
    createText({
      label:
        "Die Seite zu diesem Link existiert nicht, wurde umgezogen oder gelöscht. Überprüfen Sie ihre Eingabe oder nutzen Sie unsere seiteninterne Suchfunktion. Gern können Sie auch Kontakt zu uns aufnehmen.",
      tag: "p",
      variant: "body-light",
    })
  );

  four.append(pic, content);

  return four;
};
