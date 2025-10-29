(() => {
  const slideSpeed = document
    .querySelector(".js-hero-swiper")
    .getAttribute("data-swiper-speed");

  const heroSwiper = new Swiper(".js-hero-swiper", {
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: {
      delay: parseInt(slideSpeed, 10) * 1000,
    },
    scrollbar: {
      el: ".js-hero-scrollbar",
    },
    loop: true,
    speed: 1000,
  });
})();
