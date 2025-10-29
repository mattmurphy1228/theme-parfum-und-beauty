import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./team-card.css";

export const createTeamCard = () => {
  const teamCard = document.createElement("article");
  teamCard.classList.add("team-card");

  const pic = createImage({ srcDesktop: "/Liljana.png", className: "cover" });
  pic.classList.add("team-card__image");

  const content = document.createElement("div");
  content.classList.add("team-card__content");

  content.append(
    createText({
      label: "Gründerin & geschäftsführerin",
      variant: "h4",
      tag: "h4",
    }),
    createText({
      label: "Liljana Turbic-Jasarovska",
      variant: "h2",
      tag: "h2",
    }),
    createButton({ label: "Mehr", noStretchMobile: true })
  );

  teamCard.append(pic, content);

  return teamCard;
};
