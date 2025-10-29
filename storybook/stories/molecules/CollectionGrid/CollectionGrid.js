import { createCollectionBannerAD } from "../CollectionBannerAD/CollectionBannerAD";
import { createProductCard } from "../ProductCard/ProductCard";

import "./collection-grid.css";

export const createCollectionGrid = ({ amount = 10 }) => {
  const collectionGrid = document.createElement("div");
  collectionGrid.classList.add("collection-grid");

  const mobileAd = createCollectionBannerAD();
  mobileAd.classList.add("collection-grid--mobile-ad");

  const desktopAd = createCollectionBannerAD();
  desktopAd.classList.add("collection-grid--desktop-ad");

  let desktopAdd = false;
  let mobileAdd = false;

  for (let index = 0; index < amount; index += 1) {
    collectionGrid.append(createProductCard({ mobileLarge: false }));
    if (!mobileAdd && (index + 1) % 6 === 0) {
      collectionGrid.append(mobileAd);
      mobileAdd = true;
    }
    if (!desktopAdd && (index + 1) % 12 === 0) {
      collectionGrid.append(desktopAd);
      desktopAdd = true;
    }
  }

  if (!mobileAdd) {
    collectionGrid.append(mobileAd);
  }

  if (!desktopAdd) {
    collectionGrid.append(desktopAd);
  }

  return collectionGrid;
};
