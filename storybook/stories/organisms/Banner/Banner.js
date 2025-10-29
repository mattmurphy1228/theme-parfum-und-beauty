import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButtonGroup } from "../../molecules/ButtonGroup/ButtonGroup";
import "./banner.css";

export const createBanner = ({
  heading = "Brand of the week: <br> Augustinus Bader",
  text = "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
  srcDesktop = "/DesktopBanner.png",
  srcMobile = "/MobileBanner.png",
  altText = "Banner background",
}) => {
  const banner = document.createElement("main");
  banner.classList.add("banner", "page-width");

  const bannerBackground = createImage({
    srcDesktop,
    srcMobile,
    altText,
    className: "banner__background-image",
  });

  const content = document.createElement("div");
  content.classList.add("banner__content");

  const buttonGroup = createButtonGroup({
    buttons: [
      { label: "Shoppen", link: "#", variant: "white" },
      { label: "Mehr zur Brand", link: "#", variant: "outline-white" },
    ],
  });

  content.append(
    createText({ tag: "h1", variant: "h1", label: heading, color: "white" }),
    createText({
      tag: "p",
      variant: "body-light",
      label: text,
      color: "white",
    }),
    buttonGroup
  );

  banner.append(bannerBackground, content);

  return banner;
};
