/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
const MobileMenuChildModule = (() => {
  const animateSublink = (parentMenu, childMenu, opener) => {
    opener.addEventListener("click", () => {
      parentMenu.style.maxHeight = `${parentMenu.scrollHeight}px`;
      parentMenu.classList.remove("mobile-menu-child--show");
      parentMenu.classList.add("mobile-menu-child--hide");
      parentMenu.style.maxHeight = `${0}px`;

      childMenu.classList.remove("mobile-menu-child--hide");
      childMenu.classList.add("mobile-menu-child--show");
      childMenu.style.maxHeight = `${childMenu.scrollHeight}px`;
    });
  };

  const closeSublink = (parentMenu, childMenu, closer) => {
    closer.addEventListener("click", () => {
      childMenu.style.maxHeight = `${childMenu.scrollHeight}px`;
      childMenu.classList.remove("mobile-menu-child--show");
      childMenu.classList.add("mobile-menu-child--hide");
      childMenu.style.maxHeight = `${0}px`;

      parentMenu.classList.remove("mobile-menu-child--hide");
      parentMenu.classList.add("mobile-menu-child--show");
      parentMenu.style.maxHeight = `${parentMenu.scrollHeight}px`;
    });
  };

  return {
    animateSublink,
    closeSublink,
  };
})();

export const { animateSublink, closeSublink } = MobileMenuChildModule;
