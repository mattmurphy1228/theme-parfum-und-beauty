import { createText } from "./Text";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Atoms/Text",
  tags: ["autodocs"],
  render: ({ ...args }) => createText({ ...args }),
  argTypes: {
    tag: {
      options: ["h1", "h2", "h3", "h4", "p", "span"],
      control: { type: "select" },
    },
    variant: {
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "body-black",
        "body-medium",
        "body-light",
        "usp-bar-text",
        "telefon-text",
        "hero-text",
      ],
      control: { type: "select" },
    },
    color: {
      options: ["black", "white", "dark-gray", "light-gray", "medium-gray"],
      control: { type: "select" },
    },
    label: "text",
    upperCase: "boolean",
  },
  args: {
    tag: "p",
    variant: "body-black",
    color: "black",
    label: "Text",
    upperCase: false,
    textunderline: false,
  },
};

export const h1 = {
  args: {
    label: "Im a h1",
    tag: "h1",
    variant: "h1",
  },
};

export const h2 = {
  args: {
    label: "Im a h2",
    tag: "h2",
    variant: "h2",
  },
};

export const h3 = {
  args: {
    label: "Im a h3",
    tag: "h3",
    variant: "h3",
  },
};

export const h4 = {
  args: {
    label: "Im a h4",
    tag: "h4",
    variant: "h4",
  },
};

export const bodyLight = {
  args: {
    label: "Body Light",
    tag: "p",
    variant: "body-light",
  },
};

export const bodyMedium = {
  args: {
    label: "Body Medium",
    tag: "p",
    variant: "body-medium",
  },
};

export const bodyBlack = {
  args: {
    label: "Body Black",
    tag: "p",
    variant: "body-black",
  },
};

export const uspBar = {
  args: {
    label: "kostenloser versand",
    variant: "usp-bar-text",
    color: "white",
  },
};

export const telefon = {
  args: {
    label: "+49 (0) 6196 7668264",
    variant: "telefon-text",
  },
};
