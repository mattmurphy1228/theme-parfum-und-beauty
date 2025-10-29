import { createTextCollection } from "./TextCollection";

export default {
  title: "Organisms/TextCollection",
  tags: ["autodocs"],
  render: ({ ...args }) => createTextCollection({ ...args }),
  argTypes: {
    heading: { control: { type: "text" } },
    description: { control: { type: "text" } },
    amounOfListItems: { control: { type: "number", min: 1, max: 5 } },
  },
};

export const Default = {
  args: {
    heading: "Luxus- und Nischenparfums! <br> Was macht sie so einzigartig?",
    description:
      "Purer Luxus ist kein selbstverständliches Gut. Darauf basiert auch das Konzept von Nischendüften, die für gerade jenen Luxus bekannt sind. Die exklusiven Duftkompositionen bestehen jeweils aus handverlesenen Ingredienzen, wobei die Kreationen allein den Visionen des Parfümeurs entspringen. Die besonderen Zusammenstellungen sind quasi einzigartige Schöpfungswerke, die es nur in limitierten Stückzahlen gibt.",
    amounOfListItems: 4,
  },
};

export const WithImage = {
  args: {
    heading: "Luxus- und Nischenparfums! <br> Was macht sie so einzigartig?",
    description:
      "Purer Luxus ist kein selbstverständliches Gut. Darauf basiert auch das Konzept von Nischendüften, die für gerade jenen Luxus bekannt sind. Die exklusiven Duftkompositionen bestehen jeweils aus handverlesenen Ingredienzen, wobei die Kreationen allein den Visionen des Parfümeurs entspringen. Die besonderen Zusammenstellungen sind quasi einzigartige Schöpfungswerke, die es nur in limitierten Stückzahlen gibt.",
    amounOfListItems: 4,
    image: "/textcollectionimage.png",
  },
};
