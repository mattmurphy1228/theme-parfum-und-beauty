import { createImage } from "../../atoms/Image/Image";

import { initMarkenSliderSwiper } from "./MarkenSliderModule";

import "./marken-slider.css";

export const createMarkenSlider = ({ brands }) => {
  const markenSlider = document.createElement("section");

  const mobile = document.createElement("div");
  mobile.classList.add("marken-slider--mobile");
  const swiperFather = document.createElement("div");
  swiperFather.classList.add("swiper", "marken-slider");

  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper", "marken-swiper-wrapper");
  swiperFather.append(swiperWrapper);

  const desktop = document.createElement("div");
  desktop.classList.add("marken-slider--desktop", "page-width");

  brands.forEach((brand) => {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");

    const brandImage = createImage({ srcDesktop: brand, className: "contain" });
    brandImage.classList.add("marken-slider__marke");

    const anchor = document.createElement("a");
    anchor.href = "#";
    anchor.append(brandImage);

    swiperSlide.append(anchor);

    swiperWrapper.append(swiperSlide);

    const desktopAnchor = document.createElement("a");
    desktopAnchor.href = "#";
    desktopAnchor.append(brandImage.cloneNode(true));

    desktop.append(desktopAnchor);
  });

  brands.forEach((brand) => {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");

    const brandImage = createImage({ srcDesktop: brand, className: "contain" });
    brandImage.classList.add("marken-slider__marke");

    const anchor = document.createElement("a");
    anchor.href = "#";
    anchor.append(brandImage);

    swiperSlide.append(anchor);

    swiperWrapper.append(swiperSlide);

    const desktopAnchor = document.createElement("a");
    desktopAnchor.href = "#";
    desktopAnchor.append(brandImage.cloneNode(true));

    desktop.append(desktopAnchor);
  });

  mobile.append(swiperFather);

  markenSlider.append(mobile, desktop);

  initMarkenSliderSwiper(swiperFather);

  return markenSlider;
};
