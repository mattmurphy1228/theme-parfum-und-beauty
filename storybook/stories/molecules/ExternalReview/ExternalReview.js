import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./external-review.css";

export const createExternalReview = ({
  image = "/forbes.svg",
  title = "Kleiner Lusux in der Niesche",
  text = "Der Onlineshop von 'Das Parfum & Beauty' ist alles andere als Standard. Hier wird auf außergewöhnliche Marken mit hoher Qualität gesetzt. „Einzigartig!“ – so beschreibt die Gründerin ihre Welt der Nischenprodukte.",
}) => {
  const parent = document.createElement("article");
  parent.classList.add("external-review");

  const btn = createButton({
    label: "Artikel lesen",
    href: "#",
  });
  btn.classList.add("external-review--bottom-align");

  const pic = createImage({ srcDesktop: image, className: "contain" });
  pic.classList.add("external-review__max-height");

  parent.append(
    pic,
    createText({ label: title, tag: "h4", variant: "body-medium" }),
    createText({ label: text, tag: "p", variant: "body-light" }),
    btn
  );

  return parent;
};
