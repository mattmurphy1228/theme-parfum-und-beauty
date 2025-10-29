import { createCartDrawer } from "./CartDrawer";

export default {
  title: "Organisms/CartDrawer",
  tags: ["autodocs"],
  render: ({ ...args }) => createCartDrawer({ ...args }),
};

export const Default = {};

export const Empty = {
  args: {
    empty: true,
  },
};

export const MultipleItems = {
  args: {
    empty: false,
    items: 3,
  },
};
