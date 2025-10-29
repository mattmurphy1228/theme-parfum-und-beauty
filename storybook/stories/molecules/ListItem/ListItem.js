import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";
import "./list-item.css";

export const createListItem = ({
  heading = "Aloe Bardensis Leaf Juice = Aloe Vera Gel",
  content = "Purer Luxus ist kein selbstverständliches Gut. Darauf basiert auch das Konzept von Nischendüften, die für gerade jenen Luxus bekannt sind. Die exklusiven Duftkompositionen bestehen jeweils aus handverlesenen Ingredienzen, wobei die Kreationen allein den Visionen des Parfümeurs entspringen. Die besonderen Zusammenstellungen sind quasi einzigartige Schöpfungswerke, die es nur in limitierten Stückzahlen gibt.",
  image = "/ListItemImage.png",
  count = "1.",
  textCenter = false,
}) => {
  if (count === "") {
    const simpleText = document.createElement("div");
    simpleText.append(
      createText({
        label: content,
        tag: "p",
        variant: "body-light",
      })
    );
    if (textCenter) {
      simpleText.classList.add("list-item--center");
    }

    if (!image) {
      return simpleText;
    }
    const listItem = document.createElement("div");
    listItem.classList.add("list-item");

    const listItemImage = createImage({
      srcDesktop: image,
      className: "cover",
    });

    listItemImage.classList.add("list-item__image");
    listItem.append(simpleText, listItemImage);

    return listItem;
  }
  const gridLayout = document.createElement("div");
  gridLayout.classList.add("list-item__layout");

  const marker = createText({ label: count, tag: "p", variant: "h2" });
  marker.classList.add("list-item__marker");

  const title = createText({
    label: heading,
    tag: "h3",
    variant: "body-black",
  });
  title.classList.add("list-item__heading");

  const description = createText({
    label: content,
    tag: "p",
    variant: "body-light",
  });
  description.classList.add("list-item__content");

  gridLayout.append(marker, title, description);

  if (!image) {
    return gridLayout;
  }

  const listItem = document.createElement("div");
  listItem.classList.add("list-item");

  const listItemImage = createImage({ srcDesktop: image, className: "cover" });
  listItemImage.classList.add("list-item__image");

  listItem.append(gridLayout, listItemImage);

  return listItem;
};
