import { createOrderState } from "./OrderState";

export default {
  title: "Atoms/OrderState",
  tags: ["autodocs"],
  render: ({ ...args }) => createOrderState({ ...args }),
};

export const Default = {};

export const Storniert = {
  args: {
    label: "Storniert",
  },
};

export const Verschickt = {
  args: {
    label: "Verschickt",
  },
};
