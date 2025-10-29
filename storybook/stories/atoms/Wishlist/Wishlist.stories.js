import { createWishlist } from "./Whislist";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Atoms/Wishlist",
  tags: ["autodocs"],
  render: ({ ...args }) => createWishlist({ ...args }),
};

export const Default = {};
