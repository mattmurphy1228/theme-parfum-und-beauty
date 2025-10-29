import { createButton } from "../../atoms/Button/Button";
import { createText } from "../../atoms/Text/Text";
import { createListItem } from "../../molecules/ListItem/ListItem";
import { createImage } from "../../atoms/Image/Image";

import "./text-collection.css";

export const createTextCollection = ({
  heading,
  description,
  amounOfListItems,
  image = "",
}) => {
  const textCollection = document.createElement("section");
  textCollection.classList.add("page-width", "text-collection");

  if (image !== "") {
    const pic = createImage({ srcDesktop: image, className: "cover" });
    pic.classList.add("text-collection__image");
    textCollection.append(pic);
  }

  const header = document.createElement("header");
  header.classList.add("text-collection__header");

  const moreBtn = createButton({
    label: "... weiterlesen",
    variant: "underline",
  });
  moreBtn.classList.add("opacity-100");

  header.append(
    createText({ label: heading, tag: "h2", variant: "h2" }),
    createText({ label: description, tag: "p", variant: "body-light" }),
    moreBtn
  );

  const orderedList = document.createElement("div");
  orderedList.classList.add("text-collection__ordered-list");

  for (let i = 0; i < amounOfListItems; i += 1) {
    orderedList.append(createListItem({ count: i + 1 }));
  }

  textCollection.append(header, orderedList);

  moreBtn.addEventListener("click", () => {
    orderedList.style.maxHeight = `${orderedList.scrollHeight}px`;
    moreBtn.classList.add("opacity-0", "text-collection__more-btn");
  });

  return textCollection;
};
