import { createMegaMenu } from "./MegaMenu";

export default {
  title: "Molecules/MegaMenu",
  tags: ["autodocs"],
  render: ({ ...args }) => createMegaMenu({ ...args }),
  args: {
    menu: {
      offerPic1: "",
      offerText1: "",
      offerPic2: "",
      offerText2: "",
      subMenus: [
        {
          title: "Frauen",
          sublinks: ["Haare", "Augenbrauen"],
        },
        {
          title: "Männer",
          sublinks: ["Bart"],
        },
        {
          title: "Divers",
          sublinks: ["Haare"],
        },
        {
          title: "Vegan",
          sublinks: [],
        },
      ],
    },
  },
};

export const Default = {};

export const OneImage = {
  args: {
    menu: {
      offerPic1: "/megamenuImage.png",
      offerText1: "Neu: Woman in Gold",
      offerPic2: "",
      offerText2: "",
      subMenus: [
        {
          title: "Frauen",
          sublinks: ["Haare", "Augenbrauen"],
        },
        {
          title: "Männer",
          sublinks: ["Bart"],
        },
        {
          title: "Divers",
          sublinks: ["Haare"],
        },
        {
          title: "Vegan",
          sublinks: [],
        },
      ],
    },
  },
};

export const TwoImages = {
  args: {
    menu: {
      offerPic1: "/megamenuImage.png",
      offerText1: "Neu: Woman in Gold",
      offerPic2: "/megamenuImage.png",
      offerText2: "Neu: Woman in Gold",
      subMenus: [
        {
          title: "Frauen",
          sublinks: ["Haare", "Augenbrauen"],
        },
        {
          title: "Männer",
          sublinks: ["Bart"],
        },
        {
          title: "Divers",
          sublinks: ["Haare"],
        },
        {
          title: "Vegan",
          sublinks: [],
        },
      ],
    },
  },
};
