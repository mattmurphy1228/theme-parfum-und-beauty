/* eslint-disable no-param-reassign */
const QuantitySelectorModule = (() => {
  const quantitySelectorFunctionality = (minus, plus, display) => {
    minus.addEventListener("click", () => {
      const amount = parseInt(display.value, 10);
      display.value = amount - 1;
      if (amount - 1 === 1) {
        minus.disabled = true;
      }
    });

    plus.addEventListener("click", () => {
      const amount = parseInt(display.value, 10);
      if (amount === 1) {
        minus.disabled = false;
      }
      display.value = amount + 1;
    });

    display.addEventListener("change", () => {
      if (display.value < 1) {
        display.value = 1;
        minus.disabled = true;
      }
      if (display.value > 1) {
        minus.disabled = false;
      }
    });
  };

  return {
    quantitySelectorFunctionality,
  };
})();

export const { quantitySelectorFunctionality } = QuantitySelectorModule;
