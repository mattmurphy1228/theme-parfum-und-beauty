import { createUsps } from "./Usps";

export default {
  title: "Organisms/Usps",
  tags: ["autodocs"],
  render: ({ ...args }) => createUsps({ ...args }),
  argTypes: {
    usps: {
      control: "object",
    },
  },
};

export const Default = {
  args: {
    usps: [
      {
        svg: "/packet.svg",
        heading: "Gratis Rücklieferungen",
        label:
          "Senden Sie Ihre Lieferung innerhalb von 14 Tagen problemlos zurück.",
      },
      {
        svg: "/telefon.svg",
        heading: "Sie erreichen uns direkt",
        label: "Rufen Sie uns an, wir helfen Ihnen gerne weiter.",
        telefon: "+49 (0) 6196 7668264",
      },
      {
        svg: "/whatsapp.svg",
        heading: "Schreiben Sie per WhatsApp",
        label: "Bei Fragen kontaktieren Sie den Kundenservice.",
        telefon: "+49 (0) 170 . 231 8697",
      },
    ],
  },
};
