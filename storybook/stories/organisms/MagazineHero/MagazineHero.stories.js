import MagazineHero from "./MagazineHero";

// Default export
export default {
  title: "Organisms/MagazineHero",
  tags: ["autodocs"],
  component: MagazineHero,
  argTypes: {
    buttons: {
      control: "object",
      description:
        "Array of button configurations, each with label, link, and variant.",
    },
    tagline: {
      control: "text",
      description: "Small header text.",
    },
    heading: {
      control: "text",
      description: "Title text.",
    },
  }
};

export const Default = {
  args: {
    buttons: [
      { label: "BEAUTY", link: "#", variant: "white" },
      { label: "INTERIEUR", link: "#", variant: "outline-white" },
      { label: "WELL-BEING", link: "#", variant: "outline-white" },
      { label: "TRAVEL", link: "#", variant: "outline-white" },
    ],
    tagline: "düfte. pflege. leben. luxus",
    heading: "Das DPAB Magazin",
  },
};
