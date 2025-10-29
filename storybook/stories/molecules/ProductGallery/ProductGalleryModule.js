/* eslint-disable no-unused-vars */
const ProductGalleryModule = (() => {
  const initSwipers = (secondarySwiper, mainSwiper, prev, next) => {
    const secondary = new Swiper(secondarySwiper, {
      slidesPerView: "auto",
      spaceBetween: 24,
      freeMode: true,
      watchSlidesProgress: true,
    });

    const main = new Swiper(mainSwiper, {
      slidesPerView: 1,
      navigation: {
        nextEl: next,
        prevEl: prev,
      },
      thumbs: {
        swiper: secondary,
      },
    });
  };

  return {
    initSwipers,
  };
})();

export const { initSwipers } = ProductGalleryModule;
