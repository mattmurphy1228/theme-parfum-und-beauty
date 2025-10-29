import "./badge.css";

export const createBadge = ({ variant = "bestseller", text }) => {
  const badge = document.createElement("div");
  badge.classList.add("badge");

  switch (variant) {
    case "bestseller": {
      badge.classList.add("badge--black");
      const span = document.createElement("span");
      if (text) {
        span.innerText = text;
      } else {
        span.innerText = "bestseller";
      }
      badge.append(span);
      break;
    }

    case "baldWieder": {
      badge.classList.add("badge--grey");
      const span = document.createElement("span");
      if (text) {
        span.innerText = text;
      } else {
        span.innerText = "bald wieder";
      }
      badge.append(span);
      break;
    }

    case "category--black": {
      badge.classList.add("badge--black");
      const span = document.createElement("span");
      if (text) {
        span.innerText = text;
      } else {
        span.innerText = "category";
      }
      badge.append(span);
      break;
    }

    case "category--white": {
      badge.classList.add("badge--white");
      const span = document.createElement("span");
      if (text) {
        span.innerText = text;
      } else {
        span.innerText = "category";
      }
      badge.append(span);
      break;
    }

    default: {
      badge.classList.add("badge--black");
      const span = document.createElement("span");
      span.innerText = text;
      badge.append(span);
      break;
    }
  }

  return badge;
};
