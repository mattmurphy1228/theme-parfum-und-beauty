const MarkenSliderModule = (() => {
  const initMarkenSliderSwiper = (swiperFather) => {
    // eslint-disable-next-line no-new, no-undef
    new Swiper(swiperFather, {
      enable: true,
      slidesPerView: "auto",
      spaceBetween: 16,
      autoplay: {
        delay: 0,
      },
      loop: true,
      freeMode: true,
      speed: 4000,
      allowTouchMove: false,
    });
  };

  return {
    initMarkenSliderSwiper,
  };
})();

export const { initMarkenSliderSwiper } = MarkenSliderModule;
