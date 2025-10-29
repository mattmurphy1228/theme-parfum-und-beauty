import { createProductSlider } from "./ProductSlider";

export default {
  title: "Organisms/ProductSlider",
  tags: ["autodocs"],
  render: ({ ...args }) => createProductSlider({ ...args }),
  args: {
    upperHeading: "Must haves",
    heading: "Favoriten",
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.",
    productCards: 10,
  },
};

export const Default = {};
