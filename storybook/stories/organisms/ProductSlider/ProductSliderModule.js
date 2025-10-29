/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const ProductSliderModule = (() => {
  const initProductSliderSwiper = (swiperFather) => {
    const productSliderSwiper = new Swiper(swiperFather, {
      centerInsufficientSlides: true,
      slidesPerView: "auto",
      spaceBetween: 24,
    });
  };

  return {
    initProductSliderSwiper,
  };
})();

export const { initProductSliderSwiper } = ProductSliderModule;
