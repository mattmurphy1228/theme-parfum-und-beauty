import { createAnnouncementBar } from "./AnnouncementBar";

export default {
  title: "Organisms/AnnouncementBar",
  tags: ["autodocs"],
  render: ({ ...args }) => createAnnouncementBar({ ...args }),
  args: {
    desktopText:
      "Parfum & Beauty Deals: Versandkostenfrei in Deutschland ab 28€ inkl. 3 Gratisproben.",
    mobileSliders: ["Kostenfreier Versand ab 28€", "3 Gratisproben"],
  },
};

export const Default = {};
