import { createExternalReview } from "./ExternalReview";

export default {
  title: "Molecules/ExternalReview",
  tags: ["autodocs"],
  render: ({ ...args }) => createExternalReview({ ...args }),
  argTypes: {
    image: { control: { type: "file", accept: ".png" } },
    title: { control: { type: "text" } },
    text: { control: { type: "text" } },
  },
  args: {
    image: "/forbes.svg",
    title: "Kleiner Lusux in der Niesche",
    text: "Der Onlineshop von 'Das Parfum & Beauty' ist alles andere als Standard. Hier wird auf außergewöhnliche Marken mit hoher Qualität gesetzt. „Einzigartig!“ – so beschreibt die Gründerin ihre Welt der Nischenprodukte.",
  },
};

export const Default = {};
