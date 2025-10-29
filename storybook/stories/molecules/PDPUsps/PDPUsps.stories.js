import { createPDPUsps } from "./PDPUsps";

export default {
  title: "Molecules/PDPUsps",
  tags: ["autodocs"],
  render: ({ ...args }) => createPDPUsps({ ...args }),
  args: {
    usps: [
      "Kostenloser Versand mit DHL ab 200€",
      "Gratis Rücklieferung",
      "Mit Liebe Handverpackt",
      "Inklusive 3 Gratisproben",
    ],
  },
};

export const Default = {};
