import { createMobileMenuChild } from "./MobileMenuChild";

export default {
  title: "Molecules/MobileMenuChild",
  tags: ["autodocs"],
  render: ({ ...args }) => createMobileMenuChild({ ...args }),
  args: {
    parentMenu: {
      title: "Makeup",
      link: "#",
      img: "/menuPic.png",
    },
    menus: [
      {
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
      {
        parent: {
          title: "Parfums",
          img: "",
          link: "#",
        },
        sublinks: [
          {
            parent: {
              title: "Männer",
              img: "/menuPic.png",
              link: "#",
            },
            sublinks: [
              {
                parent: {
                  title: "Männer",
                  img: "/menuPic.png",
                  link: "#",
                },
                sublinks: [],
              },
            ],
          },
        ],
      },
      {
        parent: {
          title: "Parfums",
          img: "",
          link: "#",
        },
        sublinks: [],
      },
    ],
  },
};

export const Default = {};
