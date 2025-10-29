import { createImage } from "./Image";

export default {
  title: "Atoms/Image",
  tags: ["autodocs"],
  render: (args) => createImage(args),
  argTypes: {
    srcDesktop: {
      control: "text",
    },
    srcTablet: {
      control: "text",
    },
    srcMobile: {
      control: "text",
    },
    altText: {
      control: "text",
    }
  },
};

export const Default = {
  args: {
    srcDesktop: "https://placehold.co/1920",
    altText: "Default responsive image",
  },
};
