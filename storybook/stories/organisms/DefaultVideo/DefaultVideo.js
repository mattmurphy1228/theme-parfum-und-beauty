import { createImage } from "../../atoms/Image/Image";

import "./default-video.css";

export const createDefaultVideo = ({
  vid = "/BrandVideo.png",
  color = "#FFFFFF",
}) => {
  const defaultVideo = document.createElement("section");
  defaultVideo.classList.add("page-width", "default-video");

  const pic = createImage({ srcDesktop: vid, className: "cover" });
  pic.classList.add("default-video__holder");

  defaultVideo.append(pic);

  defaultVideo.style.backgroundColor = color;

  return defaultVideo;
};
