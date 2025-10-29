import { createOrders } from "./Orders";

export default {
  title: "Organisms/Orders",
  tags: ["autodocs"],
  render: ({ ...args }) => createOrders({ ...args }),
};

export const Default = {};
