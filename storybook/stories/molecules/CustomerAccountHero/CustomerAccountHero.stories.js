import { createCustomerAccountHero } from "./CustomerAccountHero";

export default {
  title: "Molecules/CustomerAccountHero",
  tags: ["autodocs"],
  render: ({ ...args }) => createCustomerAccountHero({ ...args }),
  args: {
    name: "Andreas Erdmann",
    img: "/accountHero.png",
  },
};

export const DefaultBlogCard = {};
