import { createStepOrParagraph } from "./StepOrParagraph";

export default {
  title: "Molecules/StepOrParagraph",
  tags: ["autodocs"],
  render: ({ ...args }) => createStepOrParagraph({ ...args }),
  args: {
    withProduct: true,
    bigHeading: true,
  },
};

export const Default = {};

export const WithoutProduct = {
  args: {
    withProduct: false,
  },
};

export const DifferentHeading = {
  args: {
    withProduct: false,
    bigHeading: false,
  },
};
