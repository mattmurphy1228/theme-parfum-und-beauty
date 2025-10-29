import { create404 } from "./404";

export default {
  title: "Organisms/404",
  tags: ["autodocs"],
  render: ({ ...args }) => create404({ ...args }),
};

export const Default = {};
