import { createMobileMenuItem } from "./MobileMenuItem";

export default {
  title: "Molecules/MobileMenuItem",
  tags: ["autodocs"],
  render: ({ ...args }) => createMobileMenuItem({ ...args }),
  args: {
    menu: {
      parent: {
        title: "Parfums",
        img: "/menuPic.png",
        link: "#",
      },
      sublinks: [
        {
          parent: {
            title: "Frauen",
            img: "/menuPic.png",
            link: "#",
          },
          sublinks: [],
        },
      ],
    },
  },
};

export const Default = {};

export const NoImg = {
  args: {
    menu: {
      parent: {
        title: "Parfums",
        img: "",
        link: "#",
      },
      sublinks: [
        {
          parent: {
            title: "Frauen",
            img: "/menuPic.png",
            link: "#",
          },
          sublinks: [],
        },
      ],
    },
  },
};

export const NoChild = {
  args: {
    menu: {
      parent: {
        title: "Parfums",
        img: "/menuPic.png",
        link: "#",
      },
      sublinks: [],
    },
  },
};

export const NoChildNoImage = {
  args: {
    menu: {
      parent: {
        title: "Parfums",
        img: "",
        link: "#",
      },
      sublinks: [],
    },
  },
};
