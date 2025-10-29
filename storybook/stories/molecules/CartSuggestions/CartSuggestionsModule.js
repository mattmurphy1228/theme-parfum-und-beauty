const CartSuggestionsModule = (() => {
  const initCartSuggestionsSwiper = (swiperFather, scrollbar) => {
    // eslint-disable-next-line no-new, no-undef
    const suggestionsSwiper = new Swiper(swiperFather, {
      slidesPerView: 1,
      grabCursor: true,
      spaceBetween: 0,
      scrollbar: {
        el: scrollbar,
      },
      loop: true,
    });
  };

  return {
    initCartSuggestionsSwiper,
  };
})();

export const { initCartSuggestionsSwiper } = CartSuggestionsModule;
