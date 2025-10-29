import { createText } from "../../atoms/Text/Text";

import { createMediaCard } from "../../molecules/MediaCard/MediaCard";

import "./media-recom.css";

export const createMediaRecom = () => {
  const medias = document.createElement("section");
  medias.classList.add("media-recom", "page-width");

  const layout = document.createElement("div");
  layout.classList.add("media-recom__layout");

  layout.append(createMediaCard({}));
  layout.append(createMediaCard({}));
  layout.append(createMediaCard({}));

  medias.append(
    createText({
      label: "Ähnliche Videos",
      variant: "h2",
      tag: "h2",
      textAlign: "center",
    }),
    layout
  );

  return medias;
};
