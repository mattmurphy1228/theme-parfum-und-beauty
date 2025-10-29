import { createSearch } from "./Search";

export default {
  title: "Molecules/Search",
  tags: ["autodocs"],
  render: ({ ...args }) => createSearch({ ...args }),
};

export const Default = {};
