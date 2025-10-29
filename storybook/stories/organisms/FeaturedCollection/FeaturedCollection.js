import { createText } from "../../atoms/Text/Text";
import { createCollectionCard } from "../../molecules/CollectionCard/CollectionCard";

import {
  initFeaturedCollectionSwiperDefault,
  initFeaturedCollectionSwiperVendor,
} from "./FeaturedCollectionModule";

import "./featured-collection.css";

export const createFeaturedCollection = ({
  heading = "Top-Kategorien",
  defaultCollection = true,
  textCenter = false,
  subText = "",
}) => {
  const featuredCollection = document.createElement("section");
  featuredCollection.classList.add("featured-collection", "page-width");

  const titel = createText({ label: heading, variant: "h2", tag: "h2" });
  titel.classList.add("featured-collection__heading");

  const swiperFather = document.createElement("div");
  swiperFather.classList.add("swiper", "featured-collection-swiper");
  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");
  if (defaultCollection) {
    swiperWrapper.classList.add("featured-collection--default");
  } else {
    swiperWrapper.classList.add("featured-collection--vendor");
  }
  swiperFather.append(swiperWrapper);

  for (let count = 0; count < 5; count += 1) {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");
    if (defaultCollection) {
      swiperSlide.append(createCollectionCard({}));
    } else {
      swiperSlide.append(createCollectionCard({ vendorCollection: true }));
    }
    swiperWrapper.append(swiperSlide);
  }

  const head = document.createElement("div");
  head.classList.add("featured-collection__head");

  head.append(titel);
  if (subText !== "") {
    head.append(
      createText({ label: subText, variant: "body-light", tag: "p" })
    );
  }

  if (textCenter) {
    head.classList.add("featured-collection__head--center");
  }

  featuredCollection.append(head, swiperFather);

  if (defaultCollection) {
    initFeaturedCollectionSwiperDefault(swiperFather);
  } else {
    initFeaturedCollectionSwiperVendor(swiperFather);
  }

  return featuredCollection;
};
