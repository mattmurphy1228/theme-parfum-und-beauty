const AnnouncementBarModule = (() => {
  const initAnnouncementBarSwiper = (swiperFather) => {
    // eslint-disable-next-line no-new, no-undef
    new Swiper(swiperFather, {
      slidesPerView: 1,
      spaceBetween: 0,
      allowTouchMove: false,
      autoplay: {
        delay: 4000,
      },
      loop: true,
      speed: 1000,
    });
  };

  return {
    initAnnouncementBarSwiper,
  };
})();

export const { initAnnouncementBarSwiper } = AnnouncementBarModule;
