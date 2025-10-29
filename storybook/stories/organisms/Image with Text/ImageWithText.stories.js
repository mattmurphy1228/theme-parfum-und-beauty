import { createImageWithText } from "./ImageWithText";

export default {
  title: "Organisms/ImageWithText",
  tags: ["autodocs"],
  render: ({ ...args }) => createImageWithText({ ...args }),
  argTypes: {
    heading: {
      control: "text",
    },
    headingTag: {
      options: ["h1", "h2"],
      control: { type: "select" },
    },
    headingClass: {
      options: ["h1", "h2"],
      control: { type: "select" },
    },
    text: {
      control: "text",
    },
    backgroundColor: {
      control: { type: "color" },
    },
    alignContent: {
      options: ["left", "right"],
      control: { type: "select" },
    },
    textAlignMobile: {
      options: ["left", "center"],
      control: { type: "select" },
    },
    imagePosition: {
      options: ["left", "right"],
      control: { type: "select" },
    },
    imageShape: {
      options: ["landscape", "portrait"],
      control: { type: "select" },
    },
    verlinkung: {
      options: ["text", "button", "none"],
      control: { type: "select" },
    },
    withPaddingDesktop: {
      control: "boolean",
    },
    withPaddingMobile: {
      control: "boolean",
    },
    image: { control: { type: "file", accept: ".png" } },
  },
  args: {
    heading: "Gründer und Geschichte",
    headingTag: "h2",
    headingClass: "h2",
    text: "Von der Stammzellenforschung zu preisgekrönter Hautpflege! <br> <br> Dr. Augustinus Bader war beheimatet in der Biomedizin. Mit seiner innovativen Stammzellenforschung eroberte er die Beauty-Welt und erschuf eine der größten Doktor-Brands aus Deutschland. Lesen Sie hier die Entstehungsgeschichte der Marke.",
    backgroundColor: "#FFF",
    imagePosition: "left",
    alignContent: "left",
    verlinkung: "text",
    textAlignMobile: "left",
    withPaddingDesktop: true,
    withPaddingMobile: true,
    imageShape: "landscape",
  },
  parameters: {
    chromatic: { viewports: [320, 1500] },
  },
};

export const ImageLeftUnderlinedTextWithPadding = {};

export const ImageRightUnderlinedTextWithPadding = {
  args: {
    imagePosition: "right",
    alignContent: "right",
  },
};

export const ImageLeftUnderlinedTextNoPadding = {
  args: {
    withPaddingDesktop: false,
    withPaddingMobile: false,
  },
};

export const ImageRightUnderlinedTextNoPadding = {
  args: {
    ...ImageRightUnderlinedTextWithPadding.args,
    withPaddingDesktop: false,
    withPaddingMobile: false,
  },
};

export const ImageLeftButtonWithPadding = {
  args: {
    verlinkung: "button",
  },
};

export const ImageRightButtonWithPadding = {
  args: {
    verlinkung: "button",
    imagePosition: "right",
  },
};

export const ImageLeftButtonNoPadding = {
  args: {
    verlinkung: "button",
    withPaddingDesktop: false,
    withPaddingMobile: false,
  },
};

export const ImageRightButtonNoPadding = {
  args: {
    verlinkung: "button",
    imagePosition: "right",
    alignContent: "right",
    withPaddingDesktop: false,
    withPaddingMobile: false,
  },
};

export const Willkommen = {
  args: {
    verlinkung: "none",
    withPaddingMobile: false,
    image: "/WillkommenTextWithImage.png",
    headingTag: "h1",
    headingClass: "h1",
    text: "Gegründet aus Leidenschaft für das besondere und aus Liebe zu Parfums und hochwertigen Pflegeprodukten – mit dem Ziel, einzigartige Momente des puren Luxus zu Liefern. Genussmomente für alle Sinne – sei es olfaktorisch und visuell durch Parfum und Duftkerzen oder spürbar durch hochwertige Pflegeprodukte für den ganzen Körper. Das Parfum & Beauty bietet Kunden in aller Welt ein handverlesenes Sortiment an Düften, Pflegeprodukten, Interieur-Design und Accessoires. Wir bieten exklusive und Individuelle Beratung.",
    heading: "Willkommen",
    textAlignMobile: "center",
  },
};

export const ImagePortrait = {
  args: {
    verlinkung: "none",
    withPaddingMobile: false,
    imageShape: "portrait",
  },
};
