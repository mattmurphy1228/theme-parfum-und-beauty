import SimpleImage from "../../atoms/SimpleImage/SimpleImage";
import CardContent from "../CardContent/CardContent";
import { createWrapper } from "../../../utils/componentUtils";
import "./ArticleCard.css";

const ArticleCard = ({
  src,
  date,
  author,
  title,
  readingTime,
  category,
  variant = "white",
  description = "",
}) => {
  const imageElem = SimpleImage({
    src,
    classNames: "article-card__image",
  });

  const contentElem = CardContent({
    date,
    author,
    title,
    readingTime,
    category,
    description,
  });

  const articleCard = createWrapper({
    classNames: ["article-card", `article-card--${variant}`],
    children: [imageElem, contentElem],
    tag: "article",
  });

  const linkWrapper = createWrapper({
    tag: "a",
    classNames: ["article-card__link-wrapper"],
    children: [articleCard],
  });
  linkWrapper.href = "#";

  return linkWrapper;
};

export default ArticleCard;
