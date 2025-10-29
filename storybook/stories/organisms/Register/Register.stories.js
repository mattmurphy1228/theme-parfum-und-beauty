import { createRegister } from "./Register";

export default {
  title: "Organisms/Register",
  tags: ["autodocs"],
  render: ({ ...args }) => createRegister({ ...args }),
};

export const Default = {};
