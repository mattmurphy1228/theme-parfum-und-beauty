import { createCollectionCard } from "./CollectionCard";

export default {
  title: "Molecules/CollectionCard",
  tags: ["autodocs"],
  render: ({ ...args }) => createCollectionCard({ ...args }),
  argTypes: {
    image: { control: { type: "file", accept: ".png" } },
    title: { control: { type: "text" } },
    vendorCollection: "boolean",
  },
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
  },
};

export const DefaultCollectionCard = {
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
    vendorCollection: false,
  },
};

export const DefaultVendorCollectionCard = {
  args: {
    title: "Parfums",
    image: "/CollectionImage.png",
    vendorCollection: true,
  },
};
