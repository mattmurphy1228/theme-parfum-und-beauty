import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import { createCollectionCard } from "../../molecules/CollectionCard/CollectionCard";

import { createStandardTextWithLink } from "../../molecules/StandardTextWithLink/StandardTextWithLink";

import { initFeaturedCollectionSwiperVendor } from "../FeaturedCollection/FeaturedCollectionModule";
import { topBrandsAnimation } from "./TopBrandsModule";

import "./top-brands.css";
import "../FeaturedCollection/featured-collection.css";

export const createTopBrands = ({
  heading = "Top Brands",
  brands = [
    {
      img: "/TopBrands1.png",
      title: "Xerjoff",
      text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
    },
    {
      img: "/TopBrands2.png",
      title: "Maison Francis Kurkdijan",
      text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
    },
    {
      img: "/TopBrands3.png",
      title: "Xerjoff",
      text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
    },
  ],
}) => {
  const topBrandsMobile = document.createElement("div");
  topBrandsMobile.classList.add("featured-collection", "top-brands--mobile");

  const titel = createText({ label: heading, variant: "h1", tag: "h1" });
  titel.classList.add("featured-collection__heading");

  const swiperFather = document.createElement("div");
  swiperFather.classList.add("swiper", "featured-collection-swiper");
  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");
  swiperWrapper.classList.add("featured-collection--vendor");
  swiperFather.append(swiperWrapper);

  brands.forEach((brand) => {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");
    swiperSlide.append(
      createCollectionCard({
        vendorCollection: true,
        image: brand.img,
        title: brand.title,
      })
    );
    swiperWrapper.append(swiperSlide);
  });

  topBrandsMobile.append(titel, swiperFather);

  initFeaturedCollectionSwiperVendor(swiperFather);

  const topBrands = document.createElement("section");

  const topBrandsDesktop = document.createElement("div");
  topBrandsDesktop.classList.add("top-brands--desktop", "page-width");

  const desktopTitle = createText({ label: heading, tag: "h1", variant: "h1" });
  desktopTitle.classList.add("top-brands__title");

  brands.forEach((brand, index) => {
    const brandEntry = document.createElement("div");
    brandEntry.classList.add("top-brands__entry");

    const picture = createImage({ srcDesktop: brand.img, className: "cover" });
    picture.classList.add("top-brands__image");

    const anchorPic = document.createElement("a");
    anchorPic.append(picture);

    const textContent = createStandardTextWithLink({
      title: brand.title,
      text: brand.text,
      link: "Shoppen",
      lessGap: true,
    });
    textContent.classList.add("top-brands__text-content");

    brandEntry.append(anchorPic, textContent);
    topBrandsDesktop.append(brandEntry);

    if (index === 0) {
      brandEntry.classList.add("active");
    }
  });

  topBrandsAnimation(topBrandsDesktop);

  topBrandsDesktop.append(desktopTitle);

  topBrands.append(topBrandsMobile, topBrandsDesktop);

  return topBrands;
};
