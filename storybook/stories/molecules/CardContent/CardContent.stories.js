import CardContent from "./CardContent";

export default {
  title: "Molecules/CardContent",
  tags: ["autodocs"],
  component: CardContent,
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
    titleVariant: {
      control: {
        type: "select",
      },
      options: ["h1", "h2"],
    },
  },
  args: {
    date: "07.11.2024 ",
    author: "| Sai Limaye",
    title: "Herb und maskulin in den Winter",
    readingTime: "4 min lesedauer",
    category: "interieur",
    titleVariant: "h2",
  },
};

export const WithoutDescription = {};

export const WithDescription = {
  args: {
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod.",
  },
};

export const WithDescriptionAndTagline = {
  args: {
    title: "#NoSunscreen: Ist Sonnencreme wirklich schädlich?",
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
    tagline: "coverstory",
    titleVariant: "h1",
  },
};
