import ArticleList from "./ArticleList";

export default {
  title: "Organisms/ArticleList",
  tags: ["autodocs"],
  component: ArticleList,
  argTypes: {
    articles: {
      control: {
        type: "object",
      },
    },
    title: {
      control: {
        type: "text",
      },
    },
  },
  args: {
    articles: [
      {
        src: "./articleCard.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Herb und maskulin in den Winter",
        readingTime: "4 min lesedauer",
        category: "interieue",
      },
      {
        src: "./articleCard2.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Entdecken Sie die Farben der Saison",
        readingTime: "4 min lesedauer",
        category: "leben",
      },
      {
        src: "./articleCard3.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Tipps für die perfekte Rasur",
        readingTime: "4 min lesedauer",
        category: "pflege",
      },
    ],
  },
};

export const Default = {};

export const WithTitle = {
  args: {
    title: "Ähnliche Artikel",
  },
}
