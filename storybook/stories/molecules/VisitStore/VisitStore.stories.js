import { createVisitStore } from "./VisitStore";

export default {
  title: "Molecules/VisitStore",
  tags: ["autodocs"],
  render: ({ ...args }) => createVisitStore({ ...args }),
  argTypes: {
    image: { control: { type: "file", accept: ".png" } },
    title: { control: { type: "text" } },
  },
  args: {
    title: "Visit our store",
    image: "/StoreInfoImg2.png",
  },
};

export const Default = {};
