import { createCartProduct } from "./CartProduct";

export default {
  title: "Molecules/CartProduct",
  tags: ["autodocs"],
  render: ({ ...args }) => createCartProduct({ ...args }),
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
  },
};

export const Default = {};
