import { createSimpleDropdown } from "./SimpleDropdown";

export default {
  title: "Molecules/SimpleDropdown",
  tags: ["autodocs"],
  render: ({ ...args }) => createSimpleDropdown({ ...args }),
  args: {
    dropdownHead: "Deutsch",
    dropdownItems: ["Französisch", "Englisch"],
  },
};

export const Default = {};

export const OnClick = {
  args: {
    onClick: true,
  },
};
