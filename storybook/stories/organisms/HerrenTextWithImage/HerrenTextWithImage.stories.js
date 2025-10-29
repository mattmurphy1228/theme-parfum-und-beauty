import { createHerrenTextWithImage } from "./HerrenTextWithImage";

export default {
  title: "Organisms/HerrenTextWithImage",
  tags: ["autodocs"],
  render: ({ ...args }) => createHerrenTextWithImage({ ...args }),
  args: {
    heading: "Haar und Baartpflege",
    floatingHeading: "INSPIRATION",
    text: "Von der Stammzellenforschung zu preisgekrönter Hautpflege! Dr. Augustinus Bader war beheimatet in der Biomedizin. Mit seiner innovativen Stammzellenforschung eroberte er die Beauty-Welt und erschuf eine der größten Doktor-Brands aus Deutschland. Lesen Sie hier die Entstehungsgeschichte der Marke.",
    imagePosition: "left",
    image: "/herrenSection.png",
    lessPaddingBottom: false,
    lessPaddingTop: false,
    textOnImageTop: "",
    textOnImageBottom: "",
    istextOnImagePositionTop: false,
    istextOnImagePositionLeft: false,
  },
};

export const FloatingHeading = {};

export const BannerHeadingTopLeft = {
  args: {
    floatingHeading: "",
    textOnImageTop: "Entdecken sie die",
    textOnImageBottom: "düfte des winters",
    istextOnImagePositionTop: true,
    istextOnImagePositionLeft: true,
    imagePosition: "right",
  },
};

export const BannerHeadingBottomRight = {
  args: {
    floatingHeading: "",
    textOnImageTop: "Mach dir",
    textOnImageBottom: "dein zuhause",
    istextOnImagePositionTop: false,
    istextOnImagePositionLeft: false,
  },
};
