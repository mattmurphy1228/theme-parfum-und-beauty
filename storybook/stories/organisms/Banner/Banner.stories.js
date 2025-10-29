import { createBanner } from "./Banner";

export default {
  title: "Organisms/Banner",
  tags: ["autodocs"],
  render: ({ ...args }) => createBanner({ ...args }),
  argTypes: {
    heading: {
      control: "text",
    },
    text: {
      control: "text",
    },
    srcDesktop: {
      control: "text",
    },
    srcMobile: {
      control: "text",
    },
    altText: {
      control: "text",
    },
  },
};

export const Default = {
  args: {
    heading: "Brand of the week: <br> Augustinus Bader",
    text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
    srcDesktop: "/DesktopBanner.png",
    srcMobile: "/MobileBanner.png",
    altText: "Banner background",
  },
};
