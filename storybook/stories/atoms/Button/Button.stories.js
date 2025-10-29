import { createButton } from "./Button";

export default {
  title: "Atoms/Button",
  tags: ["autodocs"],
  render: ({ ...args }) => createButton({ ...args }),
  argTypes: {
    label: { control: "text" },
    variant: {
      control: { type: "select" },
      options: [
        "black",
        "white",
        "outline-black",
        "outline-white",
        "underline",
        "underline-link",
      ],
    },
    isDisabled: {
      control: "boolean",
    },
    size: {
      options: ["small", "large"],
      control: { type: "select" },
    },
    href: {
      control: "text",
    },
  },
  args: {
    label: "Button",
    variant: "black",
    size: "small",
    isDisabled: false,
    noStretchMobile: false,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Black = {
  args: {
    label: "Button",
  },
};

export const White = {
  args: {
    label: "Button",
    variant: "white",
  },
};

export const OutlineBlack = {
  args: {
    label: "Button",
    variant: "outline-black",
  },
};

export const OutlineWhite = {
  args: {
    label: "Button",
    variant: "outline-white",
  },
};

export const Underline = {
  args: {
    label: "...weiterlesen",
    variant: "underline",
  },
};

export const UnderlineLink = {
  args: {
    label: "Parfum",
    variant: "underline-link",
  },
};

export const Disabled = {
  args: {
    label: "Button",
    isDisabled: true,
  },
};

export const IconFunction = {
  args: {
    icon: "/icon-cross.svg",
  },
};
