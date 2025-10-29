const StorefrontBannerModule = (() => {
  const initStorefronBannerSwiper = (swiperFather, scrollbar) => {
    // eslint-disable-next-line no-new, no-undef
    const heroSwiper = new Swiper(swiperFather, {
      slidesPerView: 1,
      spaceBetween: 0,
      autoplay: {
        delay: 5000,
      },
      scrollbar: {
        el: scrollbar,
      },
      loop: true,
      speed: 1000,
    });
  };

  return {
    initStorefronBannerSwiper,
  };
})();

export const { initStorefronBannerSwiper } = StorefrontBannerModule;
