import { createProductInfo } from "./ProductInfo";

export default {
  title: "Molecules/ProductInfo",
  tags: ["autodocs"],
  render: ({ ...args }) => createProductInfo({ ...args }),
};

export const Default = {};
