import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButton } from "../../atoms/Button/Button";

import "./beauty-routine-step.css";

export const createStepOrParagraph = ({
  withProduct = true,
  bigHeading = true,
}) => {
  const step = document.createElement("article");
  step.classList.add("brs");

  if (bigHeading) {
    step.append(
      createText({ label: "Step 1: Reinigung", variant: "h2", tag: "h2" })
    );
  } else {
    step.append(
      createText({
        label:
          "Ebenfalls wird in vielen dieser Videos behauptet, dass Sonnenlotionen Krebs auslösen könnten. Ist das korrekt?",
        variant: "body-black",
        tag: "h3",
      })
    );
  }
  step.append(
    createText({
      label:
        "Die Reinigung beginne ich immer mit dem Schaum von Nuori. Dieser entfernt perfekt mein Augen Make-up, solange es kein wasserfestes Make-Up ist. Dank spezieller Wirkstoffe pflegt es die Haut glatt und strahlend. Für mich kommt kein anderer Reinigungsschaum in Frage! Dieser ist zudem auch noch rein organisch. Das L‘eau de Jour von Rivoli gebe ich an heißen Tagen einfach in meine Handflächen und man spürt regelrecht das Hyaluron zwischen den Fingern. Sanft auf die Haut einklopfen. ",
      variant: "body-light",
      tag: "p",
    })
  );

  const wrapper = document.createElement("div");
  wrapper.classList.add("brs__wrapper");

  const pic = createImage({
    srcDesktop: "ProductGallery.png",
    className: "cover",
  });
  pic.classList.add("brs__product-image");

  const info = document.createElement("div");
  info.classList.add("brs__product-info");
  info.append(
    createText({
      label: "NUORI",
      variant: "body-black",
      tag: "span",
      upperCase: true,
    }),
    createText({
      label: "Reinigungs Schaum",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "138€",
      variant: "body-black",
      tag: "span",
    })
  );

  wrapper.append(pic, info);

  const btn = createButton({ label: "zum produkt", variant: "outline-black" });
  btn.classList.add("brs__btn");

  wrapper.append(btn);

  if (withProduct) {
    step.append(wrapper);
  }

  return step;
};
