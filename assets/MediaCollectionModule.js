(() => {
  const header = new Swiper(".js-mc__headerSwiper", {
    slidesPerView: "auto",
    spaceBetween: 24,
    freeMode: true,
    watchSlidesProgress: true,
    centerInsufficientSlides: true,
    navigation: {
      nextEl: ".js-mc__next",
      prevEl: ".js-mc__prev",
    },
  });

  const content = new Swiper(".js-mc__contentSwiper", {
    slidesPerView: 1,
    autoHeight: true,
    effect: "fade",
    allowTouchMove: false,
    thumbs: {
      swiper: header,
    },
  });
})();
