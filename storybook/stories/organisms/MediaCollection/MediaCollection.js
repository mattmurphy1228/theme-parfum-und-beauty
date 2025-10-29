import { createText } from "../../atoms/Text/Text";

import { createMediaCard } from "../../molecules/MediaCard/MediaCard";

import { initSwipers } from "./MediaCollectionModule";

import "./media-collection.css";

export const createMediaCollection = () => {
  const medias = document.createElement("section");
  medias.classList.add("media-collection", "page-width");

  const header = document.createElement("header");
  header.classList.add("mc__header");

  const headerSwiper = document.createElement("div");
  headerSwiper.classList.add("swiper", "mc__headerSwiper");
  headerSwiper.setAttribute("thumbsSlider", "");

  header.append(headerSwiper);

  const headerSwiperWrapper = document.createElement("div");
  headerSwiperWrapper.classList.add("swiper-wrapper");

  headerSwiper.append(headerSwiperWrapper);
  const progress = document.createElement("div");
  progress.classList.add("mc__progress");

  headerSwiper.append(progress);

  const swiperSlideHeader = document.createElement("button");
  swiperSlideHeader.classList.add("swiper-slide");
  const selected = document.createElement("div");
  selected.classList.add("mc--selected");
  swiperSlideHeader.append(
    createText({
      label: "Alle Videos",
      tag: "span",
      variant: "body-light",
      upperCase: true,
    }),
    selected
  );

  const swiperSlideHeaderFirst = document.createElement("button");
  swiperSlideHeaderFirst.classList.add(
    "swiper-slide",
    "swiper-slide-thumb-active"
  );
  const selectedFirst = document.createElement("div");
  selectedFirst.classList.add("mc--selected");
  swiperSlideHeaderFirst.append(
    createText({
      label: "Alle Videos",
      tag: "span",
      variant: "body-light",
      upperCase: true,
    }),
    selectedFirst
  );

  headerSwiperWrapper.append(
    swiperSlideHeaderFirst,
    swiperSlideHeader.cloneNode(true),
    swiperSlideHeader.cloneNode(true),
    swiperSlideHeader.cloneNode(true)
  );

  const next = document.createElement("div");
  next.classList.add("swiper-button-next");
  const prev = document.createElement("div");
  prev.classList.add("swiper-button-prev");
  header.append(prev, next);

  prev.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
<path d="M14 20.0034C13.9999 19.8836 14.0161 19.7662 14.0465 19.665C14.0769 19.5638 14.1203 19.4828 14.1717 19.4316L25.5711 8.06005C25.6111 8.01956 25.655 7.99902 25.6994 8.00003C25.7676 7.99973 25.8339 8.04846 25.8872 8.13817C25.9406 8.22788 25.9778 8.3532 25.9927 8.49346C26.0077 8.63371 25.9995 8.7805 25.9694 8.9096C25.9394 9.0387 25.8894 9.14238 25.8276 9.20353L15.0004 20.0034L25.8276 30.8032C25.8978 30.8771 25.9514 31.0059 25.977 31.162C26.0026 31.3181 25.9982 31.4891 25.9646 31.6384C25.9311 31.7877 25.8711 31.9034 25.7976 31.9607C25.724 32.018 25.6428 32.0124 25.5711 31.9451L14.1717 20.5735C14.1204 20.5224 14.0771 20.4417 14.0467 20.3408C14.0163 20.2399 14.0001 20.1229 14 20.0034Z" fill="black"/>
</svg>
  `;

  next.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 20 20" fill="none">
      <path d="M13 9.99831C13 10.0582 12.992 10.1169 12.9768 10.1675C12.9616 10.2181 12.9398 10.2586 12.9141 10.2842L7.21443 15.97C7.19443 15.9902 7.17249 16.0005 7.15031 16C7.11618 16.0001 7.08305 15.9758 7.05638 15.9309C7.02972 15.8861 7.01111 15.8234 7.00364 15.7533C6.99617 15.6831 7.00027 15.6097 7.01528 15.5452C7.03029 15.4807 7.0553 15.4288 7.08618 15.3982L12.4998 9.99831L7.08618 4.59839C7.05111 4.56146 7.02431 4.49707 7.0115 4.41901C6.9987 4.34096 7.00092 4.25545 7.01769 4.18081C7.03445 4.10616 7.06444 4.04831 7.10121 4.01964C7.13798 3.99098 7.17862 3.99378 7.21443 4.02744L12.9141 9.71324C12.9398 9.73878 12.9615 9.77913 12.9767 9.82959C12.9919 9.88005 13 9.93856 13 9.99831Z" fill="black" />
    </svg>
  `;

  const contentSwiper = document.createElement("div");
  contentSwiper.classList.add("swiper", "mc__contentSwiper");

  const contentSwiperWrapper = document.createElement("div");
  contentSwiperWrapper.classList.add("swiper-wrapper");

  contentSwiper.append(contentSwiperWrapper);

  const contentSlide = document.createElement("div");
  contentSlide.classList.add("swiper-slide", "media-collection__videos-slide");

  for (let index = 0; index < 6; index += 1) {
    contentSlide.append(createMediaCard({}));
  }

  const contentSlideVer2 = document.createElement("div");
  contentSlideVer2.classList.add(
    "swiper-slide",
    "media-collection__videos-slide"
  );

  for (let index = 0; index < 6; index += 1) {
    contentSlideVer2.append(createMediaCard({ img: "/404NotFound.png" }));
  }

  contentSwiperWrapper.append(
    contentSlide.cloneNode(true),
    contentSlideVer2.cloneNode(true),
    contentSlide.cloneNode(true),
    contentSlideVer2.cloneNode(true)
  );

  medias.append(header, contentSwiper);

  initSwipers(headerSwiper, contentSwiper, prev, next);

  return medias;
};
