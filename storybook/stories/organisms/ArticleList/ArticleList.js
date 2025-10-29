import ArticleCard from "../../molecules/ArticleCard/ArticleCard";
import { createWrapper } from "../../../utils/componentUtils";
import "./ArticleList.css";
import { createText } from "../../atoms/Text/Text";

const ArticleList = ({ articles = [], title = "" }) => {
  const titleElem = title
    ? createText({
        label: title,
        tag: "h2",
        classNames: ["article-list__title"],
        variant: "h1",
      })
    : null;

  const articleList = articles.map((article) => ArticleCard(article));

  const articlesElem = createWrapper({
    classNames: ["article-list__articles"],
    children: articleList,
  });

  const articleListElem = createWrapper({
    classNames: ["article-list"],
    children: [titleElem, articlesElem],
    tag: "section",
  });

  return articleListElem;
};

export default ArticleList;
