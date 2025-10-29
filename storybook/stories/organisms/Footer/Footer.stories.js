import { createFooter } from "./Footer";

export default {
  title: "Organisms/Footer",
  tags: ["autodocs"],
  render: ({ ...args }) => createFooter({ ...args }),
  args: {
    footerMenus: [
      {
        title: "Parfums",
        sublinks: ["Frauen", "Herren", "Parfum", "Unisex"],
      },
      {
        title: "Clean Beauty",
        sublinks: ["Organic", "Vegan"],
      },
      {
        title: "Körper",
        sublinks: [
          "Body Butter",
          "Body Oil",
          "Bodylotion",
          "Deodorant",
          "Duschen & Badne",
          "Seife",
          "Pflege",
        ],
      },
      {
        title: "Beauty Food",
        sublinks: [],
      },
      {
        title: "Haare",
        sublinks: ["Conditioner", "Haarmaske", "Haaröl", "Styling"],
      },
      {
        title: "Parfums",
        sublinks: ["Frauen", "Herren", "Parfum", "Unisex"],
      },
      {
        title: "Clean Beauty",
        sublinks: ["Organic", "Vegan"],
      },
      {
        title: "Körper",
        sublinks: [
          "Body Butter",
          "Body Oil",
          "Bodylotion",
          "Deodorant",
          "Duschen & Badne",
          "Seife",
          "Pflege",
        ],
      },
    ],
    numColumnsDesktop: 6,
  },
};

export const Default = {};
