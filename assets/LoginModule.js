(() => {
  const forgor = document.querySelector(".js-forgor-password-btn");
  const forgorForm = document.querySelector(".js-forgor-form");
  const forgorFormNotification = document.querySelector(".js-recover-success");

  forgor.addEventListener("click", (e) => {
    e.preventDefault();
    forgorForm.parentElement.classList.remove("hidden");
    forgorForm.style.maxHeight = `${forgorForm.scrollHeight}px`;
    forgorForm.style.opacity = "100%";
    const eventFuncScroll = new CustomEvent("functionalScroll", {
      bubbles: true,
      detail: 300,
    });
    window.dispatchEvent(eventFuncScroll);
    forgorForm.scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest",
    });
  });

  forgorForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(forgorForm);

    try {
      const response = await fetch(`/account/recover`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      document.querySelector(".js-recover-fail").classList.add("hidden");
      forgorFormNotification.classList.remove("hidden");
      forgorForm.style.maxHeight = `${forgorForm.scrollHeight}px`;
    } catch (error) {
      document.querySelector(".js-recover-fail").classList.remove("hidden");
      forgorFormNotification.classList.add("hidden");
      forgorForm.style.maxHeight = `${forgorForm.scrollHeight}px`;
    }
  });
})();
