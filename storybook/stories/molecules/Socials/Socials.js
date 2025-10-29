import { createImage } from "../../atoms/Image/Image";

import "./socials.css";

export const createSocials = ({
  socials = [
    {
      svg: "/facebook.svg",
      link: "#",
    },
    {
      svg: "/instagram.svg",
      link: "#",
    },
    {
      svg: "/pinterest.svg",
      link: "#",
    },
  ],
}) => {
  const socialsNode = document.createElement("div");
  socialsNode.classList.add("socials");

  socials.forEach((social) => {
    const link = document.createElement("a");
    link.href = social.link;
    const logo = createImage({ srcDesktop: social.svg, className: "contain" });
    logo.classList.add("socials__logo");
    link.append(logo);
    socialsNode.append(link);
  });
  return socialsNode;
};
