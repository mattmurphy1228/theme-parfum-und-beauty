(() => {
  const giftCardBtn = document.querySelector(".js-gift-card__clipboard");
  const code = document.querySelector(".js-gift-card-code");
  const copyBtn = document.querySelector(".js-gift-copy");

  copyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(code.getAttribute("data-code"));
    giftCardBtn.classList.add("isActive");
    setTimeout(() => {
      giftCardBtn.classList.remove("isActive");
    }, 500);
  });
})();
