import { createListItem } from "./ListItem";

export default {
  title: "Molecules/ListItem",
  tags: ["autodocs"],
  render: ({ ...args }) => createListItem({ ...args }),
  argTypes: {
    heading: { control: { type: "text" } },
    content: { control: { type: "text" } },
    image: { control: { type: "file", accept: ".png" } },
    count: "text",
    textCenter: "boolean",
  },
  args: {
    heading: "Aloe Bardensis Leaf Juice = Aloe Vera Gel",
    content:
      "Purer Luxus ist kein selbstverständliches Gut. Darauf basiert auch das Konzept von Nischendüften, die für gerade jenen Luxus bekannt sind. Die exklusiven Duftkompositionen bestehen jeweils aus handverlesenen Ingredienzen, wobei die Kreationen allein den Visionen des Parfümeurs entspringen. Die besonderen Zusammenstellungen sind quasi einzigartige Schöpfungswerke, die es nur in limitierten Stückzahlen gibt.",
    count: "1.",
    textCenter: false,
  },
};

export const Default = {
  args: {
    count: "1.",
  },
};

export const WithoutCounter = {
  args: {
    count: "",
  },
};

export const SimpleText = {
  args: {
    count: "",
    image: "",
  },
};

export const SimpleTextCenter = {
  args: {
    count: "",
    image: "",
    textCenter: true,
  },
};
