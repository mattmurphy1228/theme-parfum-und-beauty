import { createBlogSection } from "./BlogSection";

export default {
  title: "Organisms/BlogSection",
  tags: ["autodocs"],
  render: ({ ...args }) => createBlogSection({ ...args }),
};

export const Default = {};
