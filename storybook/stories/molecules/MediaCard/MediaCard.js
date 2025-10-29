import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./media-card.css";

const playSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" fill="none">
  <g clip-path="url(#clip0_2364_612)">
    <path d="M53.043 36.3813L26.299 51.9813L26.299 20.7812L53.043 36.3813Z" fill="white"/>
    <path d="M36 71.5C55.6061 71.5 71.5 55.6061 71.5 36C71.5 16.3939 55.6061 0.5 36 0.5C16.3939 0.5 0.5 16.3939 0.5 36C0.5 55.6061 16.3939 71.5 36 71.5Z" stroke="white"/>
  </g>
  <defs>
    <clipPath id="clip0_2364_612">
      <rect width="72" height="72" fill="white"/>
    </clipPath>
  </defs>
</svg>
`;

export const createMediaCard = ({ img = "/mediaVid.png" }) => {
  const card = document.createElement("article");
  card.classList.add("media-card");

  const pic = createImage({ srcDesktop: img, className: "cover" });
  pic.classList.add("media-card__video");

  const svg = document.createElement("button");
  svg.classList.add("media-card__video-svg");
  svg.innerHTML = playSvg;

  pic.append(svg);

  card.append(pic);

  const content = document.createElement("div");
  content.classList.add("media-card__content");

  const banner = document.createElement("div");
  banner.classList.add("media-card__banner");
  banner.innerText = "review";

  const info = document.createElement("div");
  info.classList.add("media-card__info");

  info.append(
    createText({
      label: "07.11.2024",
      variant: "body-medium",
      tag: "span",
      color: "dark-gray",
    }),
    createText({
      label: "Diptyque Fragrances Review",
      variant: "h3",
      tag: "h3",
    })
  );

  content.append(info, banner);

  card.append(content);

  return card;
};
