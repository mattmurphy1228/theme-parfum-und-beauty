import { createHeroContent } from "../../molecules/HeroContent/HeroContent";
import { initStorefronBannerSwiper } from "./StorefrontBannerModule";

import "./storefront-banner.css";

export const createStorefrontBanner = () => {
  const hero = document.createElement("section");
  hero.classList.add("hero", "swiper");

  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");
  hero.append(swiperWrapper);

  for (let count = 0; count < 3; count += 1) {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");
    swiperSlide.append(createHeroContent({}));
    swiperWrapper.append(swiperSlide);
  }

  const swiperScrollbar = document.createElement("div");
  swiperScrollbar.classList.add("swiper-scrollbar", "hero__scrollbar");

  hero.append(swiperWrapper, swiperScrollbar);

  initStorefronBannerSwiper(hero, swiperScrollbar);

  return hero;
};
