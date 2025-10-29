import { createHeadingTextImage } from "../../molecules/HeadingTextImage/HeadingTextImage";
import { createVisitStore } from "../../molecules/VisitStore/VisitStore";

import "./store-info.css";

export const createStoreInfo = () => {
  const storeInfo = document.createElement("section");
  storeInfo.classList.add("store-info", "page-width");

  const leftSide = createHeadingTextImage({
    title: "Luxusverpackung für Premiumproduckte!",
  });
  leftSide.classList.add("store-info__left");
  const rightSide = createVisitStore({ title: "Visit our store" });
  rightSide.classList.add("store-info__right");
  const devider = document.createElement("div");
  devider.classList.add("store-info__devider");

  storeInfo.append(leftSide, devider, rightSide);

  return storeInfo;
};
