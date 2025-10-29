import { createDefaultVideo } from "./DefaultVideo";

export default {
  title: "Organisms/DefaultVideo",
  tags: ["autodocs"],
  render: ({ ...args }) => createDefaultVideo({ ...args }),
  args: {
    color: "#FFFFFF",
  },
};

export const Default = {
  args: {
    color: "#EAEEFF",
  },
};
