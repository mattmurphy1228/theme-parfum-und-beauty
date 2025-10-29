import { createAddresses } from "./Addresses";

export default {
  title: "Organisms/Addresses",
  tags: ["autodocs"],
  render: ({ ...args }) => createAddresses({ ...args }),
};

export const Default = {};
