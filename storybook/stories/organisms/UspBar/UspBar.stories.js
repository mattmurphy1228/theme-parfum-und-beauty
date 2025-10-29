import { createUspBar } from "./UspBar";

export default {
  title: "Organisms/UspBar",
  tags: ["autodocs"],
  render: ({ ...args }) => createUspBar({ ...args }),
};

export const Default = {
  args: {
    uspItems: [
      {
        svg: "/versand.svg",
        label: "Kostenloser versand",
      },
      {
        svg: "/heart.svg",
        label: "mit liebe verpackt",
      },
      {
        svg: "/proben.svg",
        label: "inklusive 3 gratisproben",
      },
    ],
  },
};
