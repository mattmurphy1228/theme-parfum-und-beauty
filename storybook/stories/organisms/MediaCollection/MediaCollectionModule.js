/* eslint-disable no-unused-vars */
const MediaCollectionModule = (() => {
  const initSwipers = (headerSwiper, contentSwiper, prev, next) => {
    const header = new Swiper(headerSwiper, {
      slidesPerView: "auto",
      spaceBetween: 24,
      freeMode: true,
      watchSlidesProgress: true,
      centerInsufficientSlides: true,
      navigation: {
        nextEl: next,
        prevEl: prev,
      },
    });

    const content = new Swiper(contentSwiper, {
      slidesPerView: 1,
      autoHeight: true,
      effect: "fade",
      allowTouchMove: false,
      thumbs: {
        swiper: header,
      },
    });
  };

  return {
    initSwipers,
  };
})();

export const { initSwipers } = MediaCollectionModule;
