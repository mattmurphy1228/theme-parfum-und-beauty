import { createBlogCard } from "./BlogCard";

export default {
  title: "Molecules/BlogCard",
  tags: ["autodocs"],
  render: ({ ...args }) => createBlogCard({ ...args }),
  argTypes: {
    title: { control: { type: "text" } },
    text: "text",
    image: { control: { type: "file", accept: ".png" } },
    size: {
      control: { type: "select" },
      options: ["normal", "large"],
    },
  },
  args: {
    title: "Düfte für morgen",
    text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.",
    image: "/BlogCardBase.png",
    size: "normal",
    linkText: "story lesen",
    upperHeading: "",
    onSection: false,
  },
};

export const DefaultBlogCard = {};

export const LargeBlogCard = {
  args: {
    size: "large",
  },
};

export const BlogCardOnSection = {
  args: {
    linkText: "shoppen",
    size: "large",
    upperHeading: "Clean beauty",
    onSection: true,
  },
};
