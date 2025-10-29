import { createFooterMenu } from "./FooterMenu";

export default {
  title: "Organisms/FooterMenu",
  tags: ["autodocs"],
  render: ({ ...args }) => createFooterMenu({ ...args }),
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
