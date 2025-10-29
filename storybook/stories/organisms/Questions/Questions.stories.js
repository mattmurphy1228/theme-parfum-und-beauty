import { createQuestion } from "./Questions";

export default {
  title: "Organisms/Question",
  tags: ["autodocs"],
  render: ({ ...args }) => createQuestion({ ...args }),
  args: {
    withoutImage: false,
  },
};

export const Default = {};

export const WithoutImage = {
  args: {
    withoutImage: true,
  },
};
