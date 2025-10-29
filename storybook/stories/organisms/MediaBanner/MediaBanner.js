import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./media-banner.css";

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

export const createMediaBanner = () => {
  const medias = document.createElement("section");
  medias.classList.add("media-banner");

  const background = createImage({
    srcDesktop: "/mediaBanner.png",
    className: "cover",
  });
  background.classList.add("media-banner__background");

  medias.append(background);

  const contentMobile = document.createElement("div");
  contentMobile.classList.add("media-banner__content--mobile");

  const mobileHeader = document.createElement("div");
  mobileHeader.classList.add("media-banner__content-heading--mobile");

  const svgMobile = document.createElement("div");
  svgMobile.classList.add("media-banner__play-button");
  svgMobile.innerHTML = playSvg;

  mobileHeader.append(
    svgMobile,
    createText({
      label:
        "Olivia Attwood Tells All, Vintage Shopping Tips & Second Hand Septembers",
      variant: "h3",
      tag: "h3",
      color: "white",
    })
  );

  contentMobile.append(
    createText({
      label: "DPB Postcast",
      variant: "h1",
      tag: "h1",
      color: "white",
    }),
    mobileHeader,
    createText({
      label:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, ",
      variant: "body-light",
      tag: "p",
      color: "white",
    })
  );

  medias.append(contentMobile);

  const desktopParent = document.createElement("div");
  desktopParent.classList.add("media-banner__desktop-parent");

  const contentDesktop = document.createElement("div");
  contentDesktop.classList.add("media-banner__content--desktop");

  contentDesktop.append(
    createText({
      label: "DPB Postcast",
      variant: "h1",
      tag: "h1",
      color: "white",
    })
  );

  const layout = document.createElement("div");
  layout.classList.add("media-banner__content-layout");

  const contentText = document.createElement("div");
  contentText.classList.add("media-banner__content-text");

  contentText.append(
    createText({
      label:
        "Olivia Attwood Tells All, Vintage Shopping Tips & Second Hand Septembers",
      variant: "h3",
      tag: "h3",
      color: "white",
    }),
    createText({
      label:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, ",
      variant: "body-light",
      tag: "p",
      color: "white",
    })
  );

  const desktopSvg = document.createElement("div");
  desktopSvg.classList.add("media-banner__play-button");

  desktopSvg.innerHTML = playSvg;

  layout.append(desktopSvg, contentText);

  contentDesktop.append(layout);

  desktopParent.append(contentDesktop);

  medias.append(desktopParent);

  return medias;
};
