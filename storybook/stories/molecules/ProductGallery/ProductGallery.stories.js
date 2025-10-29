import { createProductGallery } from "./ProductGallery";

export default {
  title: "Molecules/ProductGallery",
  tags: ["autodocs"],
  render: ({ ...args }) => createProductGallery({ ...args }),
  args: {
    images: [
      "ProductGallery.png",
      "ProductGallery.png",
      "ProductGallery.png",
      "ProductGallery.png",
      "ProductGallery.png",
    ],
  },
};

export const Default = {};
