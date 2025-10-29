import CallToAction from "./CallToAction";

export default {
  title: "Molecules/CallToAction",
  tags: ["autodocs"],
  component: CallToAction,
  argTypes: {
    text: {
      control: {
        type: "text",
      },
    },
    buttonText: {
      control: {
        type: "text",
      },
    },
  },
};

export const Default = {
  args: {
    text: "Bart und Gesichtspflege! Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
    buttonText: "lesen und shoppen",
  },
};
