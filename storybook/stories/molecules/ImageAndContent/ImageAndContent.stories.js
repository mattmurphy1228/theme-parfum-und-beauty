import ImageAndContent from "./ImageAndContent";

export default {
  title: "Molecules/ImageAndContent",
  tags: ["autodocs"],
  component: ImageAndContent,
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
    tagline: {
      control: {
        type: "text",
      },
    },
    heading: {
      control: {
        type: "text",
      },
    },
    buttonText: {
      control: {
        type: "text",
      },
    },
    callToActionText: {
      control: {
        type: "text",
      },
    },
    isImageOverlapping: {
      control: {
        type: "boolean",
      },
    },
  },
  args: {
    src: "./coverStory.png",
    date: "07.11.2024",
    tagline: "coverstory",
    heading: "Düfte für Morgen",
    buttonText: "lesen und shoppen",
    callToActionText:
      "Bart und Gesichtspflege! Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
  },
};

export const ImageOverlapping = {};

export const ContentOverlapping = {
  args: {
    isImageOverlapping: false,
  },
};
