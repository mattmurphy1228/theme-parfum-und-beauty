import { createQuantity } from "./Quantity";

export default {
  title: "Atoms/Quantity",
  tags: ["autodocs"],
  render: ({ ...args }) => createQuantity({ ...args }),
};

export const Default = {};

export const NotDisables = {
  args: {
    amount: 5,
  },
};

export const onPdp = {
  args: {
    amount: 5,
    onPdp: true,
  },
};
