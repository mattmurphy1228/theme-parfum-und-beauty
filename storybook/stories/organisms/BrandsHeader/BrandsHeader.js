import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createButton } from "../../atoms/Button/Button";
import "./brands-header.css";

export const createBrandsHeader = () => {
  const brandHeader = document.createElement("section");
  brandHeader.classList.add("page-width");
  const brandsHeaderMobile = document.createElement("div");
  brandsHeaderMobile.classList.add("brands-header--mobile");

  const pic = createImage({
    srcDesktop: "/brandsHeader.png",
    className: "cover",
  });
  pic.classList.add("brands-header__image");

  const content = document.createElement("div");
  content.classList.add("brands-header__content");

  const logo = createImage({
    srcDesktop: "/brandHeaderLogo.png",
    className: "contain",
  });
  logo.classList.add("brands-header__logo");

  content.append(
    logo,
    createText({ label: "Augustinus Bader", variant: "h2", tag: "h2" }),
    createText({
      label:
        "Strahlend schöne Haut, einen makellosen Teint, eine jugendlich frische Erscheinung oder auch tadellose Körper à la Victoria Beckham, Hailey Bieber oder Alexa Chung hätte doch jeder gerne … Wir kennen das Pflegegeheimnis der schönen Berühmtheiten, die der neuesten Technologie im Bereich der luxuriösen Hautpflege, der am öftesten.",
      variant: "body-light",
      tag: "p",
    }),
    createButton({ label: "jetzt shoppen", href: "#" })
  );

  brandsHeaderMobile.append(pic, content);

  brandHeader.append(brandsHeaderMobile);

  const brandHeaderDesktop = document.createElement("div");
  brandHeaderDesktop.classList.add("brands-header--desktop");

  const desktopLogo = createImage({
    srcDesktop: "/brandHeaderLogo.png",
    className: "contain",
  });
  desktopLogo.classList.add("brands-header__logo");

  const layout = document.createElement("div");
  layout.classList.add("brands-header--desktop__layout");

  brandHeaderDesktop.append(desktopLogo, layout);

  const leftSide = document.createElement("div");
  leftSide.classList.add("brands-header--desktop__left-side");

  leftSide.append(
    createText({
      label: "Best Sellers",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label: "The face mist",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label: "the rich cream",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label: "gesicht",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label: "körper",
      variant: "h4",
      tag: "h4",
    })
  );

  const rightSide = document.createElement("div");
  rightSide.classList.add("brands-header--desktop__right-side");

  layout.append(leftSide, rightSide);

  const desktopPic = createImage({
    srcDesktop: "/brandsHeader.png",
    className: "contain",
  });
  desktopPic.classList.add("brands-header__image");

  const desktopContent = document.createElement("div");
  desktopContent.classList.add("brands-header__content");

  const desktopText = document.createElement("div");
  desktopText.classList.add("brands-header__content-text");

  desktopText.append(
    createText({ label: "Augustinus Bader", variant: "h2", tag: "h2" }),
    createText({
      label:
        "Strahlend schöne Haut, einen makellosen Teint, eine jugendlich frische Erscheinung oder auch tadellose Körper à la Victoria Beckham, Hailey Bieber oder Alexa Chung hätte doch jeder gerne … Wir kennen das Pflegegeheimnis der schönen Berühmtheiten, die der neuesten Technologie im Bereich der luxuriösen Hautpflege, der am öftesten.",
      variant: "body-light",
      tag: "p",
    })
  );

  const desktopBtn = createButton({
    label: "jetzt shoppen",
    href: "#",
    noStretchMobile: true,
  });
  desktopBtn.classList.add("brands-header__no-shrink");

  desktopContent.append(desktopText, desktopBtn);

  rightSide.append(desktopPic, desktopContent);

  brandHeader.append(brandHeaderDesktop);

  return brandHeader;
};
