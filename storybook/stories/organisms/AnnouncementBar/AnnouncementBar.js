import { createText } from "../../atoms/Text/Text";
import { initAnnouncementBarSwiper } from "./AnnouncementBarModule";
import "./announcement-bar.css";

export const createAnnouncementBar = ({
  desktopText = "Parfum & Beauty Deals: Versandkostenfrei in Deutschland ab 28€ inkl. 3 Gratisproben.",
  mobileSliders = ["Kostenfreier Versand ab 28€", "3 Gratisproben"],
}) => {
  const announcementBar = document.createElement("section");
  announcementBar.classList.add("announcement-bar");

  const mobileAnnouncementBar = document.createElement("div");
  mobileAnnouncementBar.classList.add("swiper", "mobile-announcement-bar");

  const swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");

  mobileSliders.forEach((slide) => {
    const swiperSlide = document.createElement("div");
    swiperSlide.classList.add("swiper-slide");
    swiperSlide.append(
      createText({
        label: slide,
        tag: "span",
        variant: "body-light",
        color: "white",
      })
    );
    swiperWrapper.append(swiperSlide);
  });

  mobileAnnouncementBar.append(swiperWrapper);

  const desktopBar = document.createElement("div");
  desktopBar.classList.add("desktop-announcement-bar", "page-width");

  desktopBar.append(
    createText({
      label: desktopText,
      tag: "span",
      variant: "body-light",
      color: "white",
    })
  );

  announcementBar.append(mobileAnnouncementBar, desktopBar);

  initAnnouncementBarSwiper(mobileAnnouncementBar);

  return announcementBar;
};
