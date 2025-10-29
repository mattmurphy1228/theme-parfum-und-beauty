import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./customer-account-hero.css";

export const createCustomerAccountHero = ({
  name = "Andreas Erdmann",
  img = "/accountHero.png",
}) => {
  const banner = document.createElement("section");
  banner.classList.add("customer-account-hero");

  const pic = createImage({
    srcDesktop: img,
    className: "cover",
  });
  pic.classList.add("customer-account-hero__image");

  const bannerContent = document.createElement("div");
  bannerContent.classList.add("customer-account-hero__content", "page-width");

  bannerContent.append(
    createText({
      label: `Hallo ${name}!`,
      variant: "h2",
      tag: "h2",
      color: "white",
    })
  );

  banner.append(pic, bannerContent);

  return banner;
};
