import { createMobileMenuNav } from "./MobileMenuNav";

export default {
  title: "Organisms/MobileMenuNav",
  tags: ["autodocs"],
  render: ({ ...args }) => createMobileMenuNav({ ...args }),
  args: {
    headerMenus: [
      { title: "damen", img: "womanCollection.png" },
      { title: "herren", img: "menCollection.png" },
    ],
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
        sublinks: [],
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
              title: "Frauen",
              img: "/menuPic.png",
              link: "#",
            },
            sublinks: [],
          },
        ],
      },
    ],
  },
};

export const Default = {};
