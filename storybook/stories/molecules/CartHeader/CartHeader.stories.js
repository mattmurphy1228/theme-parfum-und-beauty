import { createCartHeader } from "./CartHeader";

export default {
  title: "Molecules/CartHeader",
  tags: ["autodocs"],
  render: ({ ...args }) => createCartHeader({ ...args }),
  args: {
    progress: 30,
  },
};

export const Default = {};

export const None = {
  args: {
    progress: 0,
  },
};

export const Full = {
  args: {
    progress: 100,
  },
};
