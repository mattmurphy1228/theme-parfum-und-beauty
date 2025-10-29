import { createText } from "../../atoms/Text/Text";

import { createCartSuggestion } from "../CartSuggestion/CartSuggestion";

import { initCartSuggestionsSwiper } from "./CartSuggestionsModule";

import "./cart-suggestions.css";

export const createCartSuggestions = ({ onPdp = false }) => {
  const cartSuggestions = document.createElement("div");
  cartSuggestions.classList.add("cart-suggestions");

  let title;

  if (onPdp) {
    title = createText({
      label: "Weitere Artikel dieser Kollektion",
      variant: "h3",
      tag: "h3",
    });
  } else {
    title = createText({
      label: "Das könnte dir auch gefallen...",
      variant: "h4",
      tag: "h4",
      upperCase: true,
    });
  }

  title.classList.add("cart-suggestions__title");

  cartSuggestions.append(title);

  const swiper = document.createElement("div");
  swiper.classList.add("swiper");

  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");

  for (let i = 0; i < 3; i += 1) {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");

    const cart = createCartSuggestion();

    slide.append(cart);

    swiperWrapper.append(slide);
  }

  swiper.append(swiperWrapper);

  cartSuggestions.append(swiper);

  const swiperScrollbar = document.createElement("div");
  swiperScrollbar.classList.add(
    "swiper-scrollbar",
    "swiper-scrollbar--default--black",
    "cart-suggestions-scrollbar"
  );

  swiper.append(swiperScrollbar);

  initCartSuggestionsSwiper(swiper, swiperScrollbar);

  return cartSuggestions;
};
