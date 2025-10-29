import CardContent from "../../molecules/CardContent/CardContent";
import { createWrapper } from "../../../utils/componentUtils";
import "./BlogHero.css"

const BlogHero = ({
  date,
  author,
  title,
  readingTime,
  category,
  description,
  tagline,
}) => {
  const cardContent = CardContent({
    date,
    author,
    title,
    readingTime,
    category,
    description,
    tagline,
    titleVariant: "h1",
  });

  return createWrapper({
    children: [cardContent],
    classNames: ["blog-hero"],
    tag: "section",
  });
};

export default BlogHero;
