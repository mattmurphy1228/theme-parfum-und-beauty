import SimpleImage from "./SimpleImage";

export default {
  title: "Atoms/SimpleImage",
  tags: ["autodocs"],
  component: SimpleImage,
  argTypes: {
    src: {
      control: {
        type: "text",
      },
    },
  },
  args: {
    src: "https://placehold.jp/768x768.png",
  },
};

export const Default = {};
