import { createOrder } from "./Order";

export default {
  title: "Molecules/Order",
  tags: ["autodocs"],
  render: ({ ...args }) => createOrder({ ...args }),
};

export const Default = {};
