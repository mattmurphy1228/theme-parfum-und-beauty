import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButton } from "../../atoms/Button/Button";

import "./search-placeholder.css";

export const createSearchPlaceholder = ({ amount = 6 }) => {
  const searchPlaceholder = document.createElement("section");
  searchPlaceholder.classList.add("search-placeholder", "page-width");

  const header = document.createElement("div");
  header.classList.add("search-placeholder__header");

  header.append(
    createText({
      label: "Ihre Suche war nicht erfolgreich?",
      tag: "h1",
      variant: "h1",
    }),
    createText({
      label: "Schauen Sie sich gern in unserem Shop um!",
      tag: "span",
      variant: "body-light",
    })
  );
  searchPlaceholder.append(header);

  const cards = document.createElement("div");
  cards.classList.add("search-placeholder__cards");

  for (let index = 0; index < amount; index += 1) {
    const card = document.createElement("article");
    card.classList.add("search-placeholder__card");

    const pic = createImage({
      srcDesktop: "/searchPlaceholder.png",
      className: "cover",
    });
    pic.classList.add("search-placeholder__card-image");

    const description = document.createElement("div");
    description.classList.add("search-placeholder__description");
    description.append(
      createText({
        label:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.",
        tag: "p",
        variant: "body-light",
      })
    );

    const content = document.createElement("div");
    content.classList.add("search-placeholder__card-content");
    const btn = createButton({
      label: "zur kategorie",
      href: "#",
      noStretchMobile: true,
    });
    btn.classList.add("search-placeholder__margin-top");
    content.append(
      createText({
        label: "Neuigkeiten",
        tag: "h2",
        variant: "h2",
      }),
      description,
      btn
    );

    card.append(pic, content);
    cards.append(card);
  }

  searchPlaceholder.append(cards);

  return searchPlaceholder;
};
