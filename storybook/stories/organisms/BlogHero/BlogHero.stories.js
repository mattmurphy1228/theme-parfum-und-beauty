import BlogHero from "./BlogHero";

export default {
  title: "Organisms/BlogHero",
  tags: ["autodocs"],
  component: BlogHero,
  argTypes: {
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
    tagline: {
      control: {
        type: "text",
      },
    },
  },
  args: {
    date: "07.11.2024 ",
    author: "| Sai Limaye",
    title: "#NoSunscreen: Ist Sonnencreme wirklich schädlich?",
    readingTime: "4 min lesedauer",
    category: "interieur",
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
    tagline: "coverstory",
  },
};

export const Default = {};
