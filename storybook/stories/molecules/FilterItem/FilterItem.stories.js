import { createFilterItem } from "./FilterItem";

export default {
  title: "Molecules/FilterItem",
  tags: ["autodocs"],
  render: ({ ...args }) => createFilterItem({ ...args }),
  args: {
    item: {
      header: "Kategorie",
      filters: ["Herren", "Frauen", "Divers", "Proben"],
      needsSearch: true,
    },
  },
};

export const Default = {};

export const withoutSearch = {
  args: {
    needsSearch: false,
  },
};
