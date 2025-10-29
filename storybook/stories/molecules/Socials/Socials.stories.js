import { createSocials } from "./Socials";

export default {
  title: "Molecules/Socials",
  tags: ["autodocs"],
  render: ({ ...args }) => createSocials({ ...args }),
  args: {
    socials: [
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
  },
};

export const Default = {};
