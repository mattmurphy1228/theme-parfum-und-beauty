import { createText } from "../../atoms/Text/Text";
import { createTeamCard } from "../../molecules/TeamCard/TeamCard";

import "./team.css";

export const createTeam = () => {
  const team = document.createElement("section");
  team.classList.add("team", "page-width");

  const header = document.createElement("header");
  header.classList.add("team__header");

  const members = document.createElement("div");
  members.classList.add("team__members");

  header.append(
    createText({
      label: "Unser Team für ihre Einzigartigkeit",
      variant: "h1",
      tag: "h1",
    }),
    createText({
      label: "Treffen Sie das Team in unserem Store in Bad Soden am Taunus.",
      variant: "body-light",
      tag: "p",
    })
  );

  team.append(header, members);

  for (let index = 0; index < 6; index += 1) {
    members.append(createTeamCard());
  }

  return team;
};
