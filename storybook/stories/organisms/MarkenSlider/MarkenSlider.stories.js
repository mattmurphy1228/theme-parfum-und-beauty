import { createMarkenSlider } from "./MarkenSlider";

export default {
  title: "Organisms/MarkenSlider",
  tags: ["autodocs"],
  render: ({ ...args }) => createMarkenSlider({ ...args }),
};

export const Default = {
  args: {
    brands: [
      "/diptyque.svg",
      "/byredo.svg",
      "/xeroffBrand.png",
      "/bdkBrand.png",
    ],
  },
};
