import { createLogin } from "./Login";

export default {
  title: "Organisms/Login",
  tags: ["autodocs"],
  render: ({ ...args }) => createLogin({ ...args }),
};

export const Default = {};
