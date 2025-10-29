import { createMenu } from "./Menu";

export default {
  title: "Molecules/Menu",
  tags: ["autodocs"],
  render: ({ ...args }) => createMenu({ ...args }),

  args: {
    isInMegaMenu: false,
    menu: {
      title: "Parfums",
      sublinks: ["Frauen", "Herren", "Parfum", "Unisex"],
    },
  },
};

export const Default = {};

export const MenuInMega = {
  args: {
    isInMegaMenu: true,
  },
};
