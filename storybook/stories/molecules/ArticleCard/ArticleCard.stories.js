import ArticleCard from "./ArticleCard";

export default {
  title: "Molecules/ArticleCard",
  tags: ["autodocs"],
  component: ArticleCard,
  argTypes: {
    src: {
      control: {
        type: "text",
      },
    },
    date: {
      control: {
        type: "text",
      },
    },
    author: {
      control: {
        type: "text",
      },
    },
    title: {
      control: {
        type: "text",
      },
    },
    readingTime: {
      control: {
        type: "text",
      },
    },
    category: {
      control: {
        type: "text",
      },
    },
    variant: {
      control: {
        type: "select",
      },
      options: ["white", "black"],
    },
    description: {
      control: {
        type: "text",
      },
    },
  },
  args: {
    src: "./articleCard.png",
    date: "07.11.2024 ",
    author: "| Sai Limaye",
    title: "Herb und maskulin in den Winter",
    readingTime: "4 min lesedauer",
    category: "interieue",
  },
};

export const White = {};

export const Black = {
  args: {
    variant: "black",
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod.",
  },
};
  