import { createHeadingTextImage } from "./HeadingTextImage";

export default {
  title: "Molecules/HeadingTextImage",
  tags: ["autodocs"],
  render: ({ ...args }) => createHeadingTextImage({ ...args }),
  argTypes: {
    image: { control: { type: "file", accept: ".png" } },
    title: { control: { type: "text" } },
    text: { control: { type: "text" } },
  },
  args: {
    title: "Luxusverpackung für Premiumproduckte!",
    image: "/StoreInfoImg1.png",
    text: "Ob als Geschenk, oder für Sie selbst. Mit unseren liebevoll und handverpackten Produkte schaffen wir ein großartiges Unboxing Erlebnis.",
  },
};

export const Default = {};
