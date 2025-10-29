import { createTopBrands } from "./TopBrands";

export default {
  title: "Organisms/TopBrands",
  tags: ["autodocs"],
  render: ({ ...args }) => createTopBrands({ ...args }),
  argTypes: {
    heading: "text",
    brands: "object",
  },
  args: {
    heading: "Top Brands",
    brands: [
      {
        img: "/TopBrands1.png",
        title: "Xerjoff",
        text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
      },
      {
        img: "/TopBrands2.png",
        title: "Maison Francis Kurkdijan",
        text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
      },
      {
        img: "/TopBrands3.png",
        title: "Xerjoff",
        text: "Die Kreationen von Sergio Momo finden seit 2004 großen Anklang in der Welt der Nischenparfums.",
      },
    ],
  },
};

export const Default = {};
