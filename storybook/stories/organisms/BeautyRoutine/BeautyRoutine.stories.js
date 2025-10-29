import { createBeautyRoutine } from "./BeautyRoutine";

export default {
  title: "Organisms/BeautyRoutine",
  tags: ["autodocs"],
  render: ({ ...args }) => createBeautyRoutine({ ...args }),
};

export const Default = {};
