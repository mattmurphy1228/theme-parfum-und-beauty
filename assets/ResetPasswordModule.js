(() => {
  const forgorForm = document.querySelector(".js-reset-pass");
  const forgorFormNotification = document.querySelector(".js-recover-success");
  const password1 = document.querySelector(".js-password-one");
  const password2 = document.querySelector(".js-password-two");
  const passwordNoMatch = document.querySelector(".js-recover-password");

  forgorForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (password1.value !== password2.value) {
      passwordNoMatch.classList.remove("hidden");
      return;
    }

    passwordNoMatch.classList.add("hidden");

    const formData = new FormData(forgorForm);

    try {
      const response = await fetch(`/account/reset`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      forgorFormNotification.classList.remove("hidden");
      forgorForm.classList.add("hidden");
    } catch (error) {
      document.querySelector(".js-recover-fail").classList.remove("hidden");
      forgorForm.classList.add("hidden");
    }
  });
})();
