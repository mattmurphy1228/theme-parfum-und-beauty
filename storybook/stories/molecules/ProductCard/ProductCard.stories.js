import { createProductCard } from "./ProductCard";

export default {
  title: "Molecules/ProductCard",
  tags: ["autodocs"],
  render: ({ ...args }) => createProductCard({ ...args }),
  args: {
    productImage: "/ProductCardImage.png",
    productBrand: "HISTOIRES DE PARFUMS",
    productTitle: "L’Eau Papier Limited Edition",
    productPrice: "138 €",
    productBadge: "",
    productIcon: false,
    mobileLarge: false,
  },
};

export const Default = {};

export const LargeMobile = {
  args: {
    mobileLarge: true,
  },
};

export const WithBestseller = {
  args: {
    productBadge: "bestseller",
  },
};

export const WithIcon = {
  args: {
    productIcon: true,
  },
};
