import { createCartSuggestion } from "./CartSuggestion";

export default {
  title: "Molecules/CartSuggestion",
  tags: ["autodocs"],
  render: ({ ...args }) => createCartSuggestion({ ...args }),
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
  },
};

export const Default = {};
