import { createCartSuggestions } from "./CartSuggestions";

export default {
  title: "Molecules/CartSuggestions",
  tags: ["autodocs"],
  render: ({ ...args }) => createCartSuggestions({ ...args }),
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
  },
};

export const Default = {};
