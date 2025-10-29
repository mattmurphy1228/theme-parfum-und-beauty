import FeaturedHeading from "./FeaturedHeading";

export default {
  title: "Molecules/FeaturedHeading",
  tags: ["autodocs"],
  component: FeaturedHeading,
  argTypes: {
    date: {
      control: {
        type: "text",
      },
    },
    tagline: {
      control: {
        type: "text",
      },
    },
    heading: {
      control: {
        type: "text",
      },
    },
    color: {
      control: {
        type: "select",
      },
      options: ["black", "white"],
    },
  }
};

export const MagazineHeroFeaturedHeading = {
  args: {
    tagline: "düfte. pflege. leben. luxus",
    heading: "Das DPAB Magazin",
    color: "white",
  },
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export const CoverStoryFeaturedHeading = {
  args: {
    date: "07.11.2024",
    tagline: "coverstory",
    heading: "Düfte für Morgen",
    color: "black",
  },
  parameters: {
    backgrounds: {
      default: "light",
    },
  },
};
