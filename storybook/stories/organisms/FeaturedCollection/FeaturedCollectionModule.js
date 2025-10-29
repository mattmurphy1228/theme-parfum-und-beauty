/* eslint-disable no-unused-vars */
const FeaturedCollectionModule = (() => {
  const initFeaturedCollectionSwiperDefault = (swiperFather) => {
    const featuredCollectionSwiper = new Swiper(swiperFather, {
      centerInsufficientSlides: true,
      slidesPerView: "auto",
      spaceBetween: 16,
      breakpoints: {
        1200: {
          enabled: false,
          centerInsufficientSlides: false,
          spaceBetween: 0,
        },
      },
    });
  };

  const initFeaturedCollectionSwiperVendor = (swiperFather) => {
    const featuredCollectionSwiper = new Swiper(swiperFather, {
      centerInsufficientSlides: true,
      slidesPerView: "auto",
      spaceBetween: 24,
    });
  };

  return {
    initFeaturedCollectionSwiperDefault,
    initFeaturedCollectionSwiperVendor,
  };
})();

export const {
  initFeaturedCollectionSwiperDefault,
  initFeaturedCollectionSwiperVendor,
} = FeaturedCollectionModule;
