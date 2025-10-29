import { createBuyGroupPDP } from "./BuyGroupPDP";

export default {
  title: "Molecules/BuyGroupPDP",
  tags: ["autodocs"],
  render: ({ ...args }) => createBuyGroupPDP({ ...args }),
};

export const Default = {};

export const Unavailable = {
  args: {
    availability: "unavailable",
  },
};

export const onlyStore = {
  args: {
    availability: "onlyStore",
  },
};
