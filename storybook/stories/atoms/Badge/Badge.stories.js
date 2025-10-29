import { createBadge } from "./Badge";

export default {
  title: "Atoms/Badge",
  tags: ["autodocs"],
  render: ({ ...args }) => createBadge({ ...args }),
  argTypes: {
    label: { control: "text" },
    variant: {
      control: { type: "select" },
      options: [
        "bestseller",
        "baldWieder",
        "category--black",
        "category--white",
      ],
    },
  },
  args: {
    variant: "bestseller",
  },
};

export const Bestseller = {};

export const BaldWieder = {
  args: {
    variant: "baldWieder",
  },
};

export const categoryWhite = {
  args: {
    variant: "category--white",
  },
};

export const categoryBlack = {
  args: {
    variant: "category--black",
  },
};
