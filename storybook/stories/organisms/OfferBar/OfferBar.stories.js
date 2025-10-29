import { createOfferBar } from "./OfferBar";

export default {
  title: "Organisms/OfferBar",
  tags: ["autodocs"],
  render: ({ ...args }) => createOfferBar({ ...args }),
  args: {
    text: "Neu eingetroffen KILIAN. ",
    link: "Jetzt mehr erfahren!",
  },
};

export const Default = {};
