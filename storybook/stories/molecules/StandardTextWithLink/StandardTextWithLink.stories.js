import { createStandardTextWithLink } from "./StandardTextWithLink";

export default {
  title: "Molecules/StandardTextWithLink",
  tags: ["autodocs"],
  render: ({ ...args }) => createStandardTextWithLink({ ...args }),
  argTypes: {
    title: { control: { type: "text" } },
    text: "text",
    link: "text",
    lessGap: "boolean",
  },
  args: {
    title: "Xerjoff",
    text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
    link: "shoppen",
    lessGap: false,
  },
};

export const Default = {};

export const LessGap = {
  args: {
    lessGap: true,
  },
};
