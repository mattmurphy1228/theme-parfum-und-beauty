import { createFeaturedCollection } from "./FeaturedCollection";

export default {
  title: "Organisms/FeaturedCollection",
  tags: ["autodocs"],
  render: ({ ...args }) => createFeaturedCollection({ ...args }),
  argTypes: {
    defaultCollection: "boolean",
    heading: "text",
  },
  args: {
    defaultCollection: true,
    heading: "Top-Kategorien",
  },
};

export const DefaultCollection = {};

export const VendorCollection = {
  args: {
    defaultCollection: false,
    heading: "Trending Now",
  },
};

export const onCollectionPage = {
  args: {
    defaultCollection: false,
    heading:
      "Ihr Parfum-Online-Shop für Damen und Herren – exklusive Nischendüfte trägt jeder gern",
    subText:
      "Parfum und Beauty sind unsere Passion. Deshalb sind wir stets auf der Suche nach innovativen Parfümeuren:innen und ihren einzigartigen Kreationen, um sie Ihnen aus erster Hand zu präsentieren. Ob leichtes Eau de Toilette, ein langanhaltendes Eau de Parfum oder ein opulenter Oud-Duft, jeder Duft hat seine eigene Spezialität. <br> Als kleine Inspiration stellen wir Ihnen im Folgenden ein paar unserer exklusivsten Marken an Nischendüften für Damen und Herren vor:",
    textCenter: true,
  },
};
