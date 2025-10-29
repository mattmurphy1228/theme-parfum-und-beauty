import { createText } from "../../atoms/Text/Text";
import { createProductCard } from "../../molecules/ProductCard/ProductCard";
import { createButton } from "../../atoms/Button/Button";

import { initProductSliderSwiper } from "./ProductSliderModule";

import "./product-slider.css";

export const createProductSlider = ({
  upperHeading = "Must haves",
  heading = "Favoriten",
  description = "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.",
  productCards = 10,
}) => {
  const productSlider = document.createElement("section");
  productSlider.classList.add("product-slider", "page-width");

  const header = document.createElement("header");
  header.classList.add("product-slider__header");

  header.append(
    createText({
      label: upperHeading,
      tag: "span",
      variant: "body-black",
      upperCase: true,
    }),
    createText({ label: heading, tag: "h2", variant: "h2" }),
    createText({ label: description, tag: "p", variant: "body-light" })
  );

  const swiperFather = document.createElement("div");
  swiperFather.classList.add(
    "swiper",
    "product-slider-swiper",
    "js-product-slider-swiper"
  );

  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");

  swiperFather.append(swiperWrapper);

  for (let index = 0; index < productCards; index += 1) {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");
    swiperSlide.append(createProductCard({ mobileLarge: true }));
    swiperWrapper.append(swiperSlide);
  }

  productSlider.append(
    header,
    swiperFather,
    createButton({ label: "alle anzeigen", noStretchMobile: true, href: "#" })
  );

  initProductSliderSwiper(swiperFather);

  return productSlider;
};
