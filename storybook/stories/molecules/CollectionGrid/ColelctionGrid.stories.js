import { createCollectionGrid } from "./CollectionGrid";

export default {
  title: "Molecules/CollectionGrid",
  tags: ["autodocs"],
  render: ({ ...args }) => createCollectionGrid({ ...args }),
  args: {
    amount: 15,
  },
};

export const Default = {};
