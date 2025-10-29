import { createButtonGroup } from "./ButtonGroup";

// Default export
export default {
  title: "Molecules/ButtonGroup",
  tags: ["autodocs"],
  render: ({ ...args }) => createButtonGroup({ ...args }),
  argTypes: {
    buttons: {
      control: "object",
      description:
        "Array of button configurations, each with label, link, and variant.",
    },
    gap: {
      control: "text",
      description: "Gap between buttons.",
    },
    justifyContent: {
      control: { type: "select" },
      options: ["flex-start", "center"],
    },
  },
  parameters: {
    backgrounds: {
      default: "black",
      values: [{ name: "black", value: "#000000" }],
    },
  },
};

export const Default = {
  args: {
    buttons: [
      { label: "Shop Now", link: "#", variant: "white" },
      { label: "Learn More", link: "#", variant: "outline-white" },
    ],
  },
};

export const MagazineHeroButtonGroup = {
  args: {
    buttons: [
      { label: "BEAUTY", link: "#", variant: "white" },
      { label: "INTERIEUR", link: "#", variant: "outline-white" },
      { label: "WELL-BEING", link: "#", variant: "outline-white" },
      { label: "TRAVEL", link: "#", variant: "outline-white" },
    ],
    gap: "12px",
    role: "navigation",
    ariaLabel: "Blog Navigation",
    justifyContent: "center",
  },
};
