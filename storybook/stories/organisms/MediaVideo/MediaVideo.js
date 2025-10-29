import { createImage } from "../../atoms/Image/Image";

import "./media-video.css";

export const createMediaVideo = () => {
  const medias = document.createElement("section");
  medias.classList.add("media-video", "page-width");

  const pic = createImage({
    srcDesktop: "/404NotFound.png",
    className: "cover",
  });
  pic.classList.add("media-video__container");

  medias.append(pic);

  return medias;
};
