import FeaturedArticleSection from "./FeaturedArticleSection";

export default {
  title: "Organisms/FeaturedArticleSection",
  tags: ["autodocs"],
  component: FeaturedArticleSection,
  argTypes: {
    articles: {
      control: {
        type: "object",
      },
    },
  },
  args: {
    articles: [
      {
        src: "./articleCardBlack1.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Herb und maskulin in den Winter",
        readingTime: "4 min lesedauer",
        category: "interieue",
        variant: "black",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumyeirmod.",
      },
      {
        src: "./articleCardBlack2.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Entdecken Sie die Farben der Saison",
        readingTime: "4 min lesedauer",
        category: "leben",
        variant: "black",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumyeirmod.",
      },
      {
        src: "./articleCardBlack3.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Tipps für die perfekte Rasur",
        readingTime: "4 min lesedauer",
        category: "pflege",
        variant: "black",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumyeirmod.",
      },
      {
        src: "./articleCardBlack4.png",
        date: "07.11.2024 ",
        author: "| Sai Limaye",
        title: "Tipps für die perfekte Rasur",
        readingTime: "4 min lesedauer",
        category: "pflege",
        variant: "black",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumyeirmod.",
      },
    ],
  },
};

export const Default = {};
