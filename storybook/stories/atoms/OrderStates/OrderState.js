import "./order-state.css";

export const createOrderState = ({ label = "Bezahlt" }) => {
  const orderState = document.createElement("div");
  orderState.classList.add("order-state");

  orderState.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="9" viewBox="0 0 8 9" fill="none">
        <circle cx="4" cy="4.27808" r="4" fill="black"/>
    </svg>
    <span class="body-medium">${label}</span>
    `;

  switch (label) {
    case "Storniert":
      orderState.classList.add("order-state--storniert");
      break;

    case "Verschickt":
      orderState.classList.add("order-state--verschickt");
      break;

    default:
      break;
  }

  return orderState;
};
