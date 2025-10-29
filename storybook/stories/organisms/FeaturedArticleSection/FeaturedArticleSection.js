import ArticleCard from "../../molecules/ArticleCard/ArticleCard";
import { createWrapper } from "../../../utils/componentUtils";
import "./FeaturedArticleSection.css";
import { createText } from "../../atoms/Text/Text";

const FeaturedArticleSection = ({ articles }) => {
  const articleList = articles.map((article) => ArticleCard(article));

  const articleWrapper = createWrapper({
    classNames: ["featured-article-section__article-wrapper"],
    children: articleList,
  });

  const titleElem = createText({
    label: "Beauty Essentials",
    variant: "h1",
    tag: "h2",
    color: "white",
    upperCase: true,
  });
  titleElem.classList.add("featured-article-section__title");

  const container = createWrapper({
    classNames: ["featured-article-section__container"],
    children: [titleElem, articleWrapper],
    tag: "div",
  });

  const articleListElem = createWrapper({
    classNames: ["featured-article-section"],
    children: [container],
    tag: "section",
  });

  return articleListElem;
};

export default FeaturedArticleSection;
