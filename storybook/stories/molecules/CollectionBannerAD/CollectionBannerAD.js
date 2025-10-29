import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./collection-banner-ad.css";

export const createCollectionBannerAD = () => {
  const banner = document.createElement("article");
  banner.classList.add("collection-banner-ad");

  const superHeading = document.createElement("div");
  superHeading.classList.add("collection-banner-ad__super-heading");

  const italic = createText({
    label: "20%",
    variant: "h1",
    tag: "h2",
    color: "white",
  });
  italic.classList.add("collection-banner-ad--italic");

  superHeading.append(
    italic,
    createText({
      label: "Black and Beauty",
      variant: "h1",
      tag: "h2",
      color: "white",
    })
  );

  banner.append(
    createText({
      label: "die besten deals bei das parfum & beauty!",
      upperCase: true,
      variant: "h4",
      tag: "h4",
      color: "white",
    }),
    superHeading,
    createText({
      label: "Unser Rabattzur Black Week bis zum 27.11.2024",
      variant: "body-light",
      tag: "p",
      color: "white",
    }),
    createButton({
      label: "code: black 20",
      variant: "outline-white",
      noStretchMobile: true,
    })
  );

  return banner;
};
