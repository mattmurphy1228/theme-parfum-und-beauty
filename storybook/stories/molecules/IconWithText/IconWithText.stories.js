import { createIconWithText } from "./IconWithText";

export default {
  title: "Molecules/IconWithText",
  tags: ["autodocs"],
  render: ({ ...args }) => createIconWithText({ ...args }),
  args: {
    svg: "/icon-account.svg",
    label: "Account",
  },
};

export const Default = {};
