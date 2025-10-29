(() => {
  const password1 = document.querySelector(".js-password-one");
  const password2 = document.querySelector(".js-password-two");
  const submitBtn = document.querySelector(".js-submit-reg");
  const passwordNoMatch = document.querySelector(".js-password-not-same");

  submitBtn.addEventListener("click", (e) => {
    if (password1.value !== password2.value) {
      e.preventDefault();
      passwordNoMatch.classList.remove("hidden");
    }
  });
})();
