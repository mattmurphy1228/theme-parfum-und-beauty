import { createPDP } from "./PDP";

export default {
  title: "Organisms/PDP",
  tags: ["autodocs"],
  render: ({ ...args }) => createPDP({ ...args }),
};

export const Default = {};

export const NotAvailable = {
  args: {
    availability: "unavailable",
  },
};

export const onlyStore = {
  args: {
    availability: "onlyStore",
  },
};
