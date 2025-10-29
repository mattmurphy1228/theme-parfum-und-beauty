import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";

import "./hero-content.css";

export const createHeroContent = ({
  upperTitle = "Your Exclusive",
  title = "Travel Essentials",
  text = "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.",
  mobileImage = "/heroSliderMobile.png",
  desktopImage1 = "/heroDesktop1.png",
  desktopImage2 = "/heroDesktop2.png",
}) => {
  const heroSlide = document.createElement("article");
  heroSlide.classList.add("hero-slide");

  const heroContent = document.createElement("div");
  heroContent.classList.add("hero-content");

  const heroHeader = document.createElement("div");
  heroHeader.classList.add("hero-content__header");

  const heroUpperHeading = createText({
    label: upperTitle,
    tag: "h2",
    variant: "hero-text",
    color: "white",
  });
  heroUpperHeading.classList.add("hero-content__upper-heading");

  heroHeader.append(
    heroUpperHeading,
    createText({
      label: title,
      tag: "h1",
      variant: "h1",
      color: "white",
    })
  );

  const description = createText({
    label: text,
    variant: "body-light",
    tag: "p",
    color: "white",
  });
  description.classList.add("hero-content__text");

  heroContent.append(
    heroHeader,
    description,
    createButton({
      label: "Shoppen",
      variant: "white",
      href: "#",
      noStretchMobile: true,
    })
  );

  document.documentElement.style.setProperty(
    "--hero-slide-mobile",
    `url("${mobileImage}")`
  );

  const desktopLeft = createImage({
    srcDesktop: desktopImage1,
    className: "cover",
  });
  desktopLeft.classList.add("hero-content__left");

  const desktopRight = createImage({
    srcDesktop: desktopImage2,
    className: "cover",
  });
  desktopRight.classList.add("hero-content__right");

  document.documentElement.style.setProperty(
    "--hero-slide-desktop1",
    `url("${desktopImage1}")`
  );

  document.documentElement.style.setProperty(
    "--hero-slide-desktop2",
    `url("${desktopImage2}")`
  );

  heroSlide.append(desktopLeft, desktopRight, heroContent);

  return heroSlide;
};
