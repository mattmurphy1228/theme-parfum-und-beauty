import { createMenuItems } from "./MenuItems";

export default {
  title: "Organisms/MenuItems",
  tags: ["autodocs"],
  render: ({ ...args }) => createMenuItems({ ...args }),
  args: {
    items: [
      "marken",
      "parfums",
      "gesicht",
      "körper",
      "clean beauty",
      "Beauty food",
      "Make-up",
      "haare",
      "herren",
      "raumdüfte",
      "accessoires",
    ],
  },
};

export const Default = {};
