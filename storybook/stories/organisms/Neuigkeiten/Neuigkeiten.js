import { createButton } from "../../atoms/Button/Button";
import { createImage } from "../../atoms/Image/Image";
import { createText } from "../../atoms/Text/Text";

import "./neuigkeiten.css";

export const createNeuigkeiten = () => {
  const neuigkeitenParent = document.createElement("section");
  neuigkeitenParent.classList.add("neuigkeiten-parent");

  const neuigkeiten = document.createElement("div");
  neuigkeiten.classList.add("neuigkeiten", "page-width");

  const blogs = document.createElement("div");
  blogs.classList.add("neuigkeiten__blogs");

  neuigkeiten.append(blogs);

  for (let index = 0; index < 2; index += 1) {
    const pic = createImage({
      srcDesktop: "/Neuigkeiten.png",
      className: "cover",
    });
    pic.classList.add("neuigkeiten__image");

    const content = document.createElement("div");
    content.classList.add("neuigkeiten__content");
    content.append(
      createText({
        label: "Neuigkeiten im shop",
        variant: "h4",
        tag: "h4",
        color: "white",
      }),
      createText({
        label: "Parfum des Monats",
        variant: "h2",
        tag: "h2",
        color: "white",
      }),
      createText({
        label:
          "Grüne High-End-Pflegeprodukte in Hülle und Fülle. Für Gesicht und Körper bietet die erfolgreiche Skincare-Marke aus den USA, Tata Harper alles, was das Herz begehrt.",
        variant: "body-light",
        tag: "p",
        color: "white",
      }),
      createButton({ label: "shoppen", variant: "underline-link-white" })
    );

    const blog = document.createElement("article");
    blog.classList.add("neuigkeiten__blog");

    blog.append(pic, content);

    blogs.append(blog);
  }

  const btn = document.createElement("div");
  btn.classList.add("neuigkeiten__button");
  btn.append(
    createButton({
      label: "mehr news",
      variant: "white",
    })
  );

  neuigkeiten.append(btn);

  neuigkeitenParent.append(neuigkeiten);

  const floatingHeading = createText({
    label: "Neuigkeiten",
    variant: "h1",
    tag: "h1",
    color: "white",
    upperCase: true,
  });
  floatingHeading.classList.add("neuigkeiten__floating-heading");

  neuigkeiten.append(floatingHeading);

  return neuigkeitenParent;
};
