import { createExternalReviews } from "./ExternalReviews";

export default {
  title: "Organisms/ExternalReviews",
  tags: ["autodocs"],
  render: ({ ...args }) => createExternalReviews({ ...args }),
  argTypes: {
    title: "text",
  },
  args: {
    title: "Top bewertet!",
  },
};

export const Default = {};
