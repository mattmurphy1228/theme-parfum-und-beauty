import { createText } from "../../atoms/Text/Text";
import { createBadge } from "../../atoms/Badge/Badge";
import { createWrapper, formatDateToISO } from "../../../utils/componentUtils";
import "./CardContent.css";

const CardContent = ({
  date,
  author,
  title,
  readingTime,
  category,
  description = "",
  tagline = "",
  titleVariant = "h2",
}) => {
  const dateElem = createText({
    variant: "body-medium",
    label: date,
    color: "dark-gray",
    tag: "time",
  });
  dateElem.setAttribute("datetime", formatDateToISO(date));

  const authorElem = createText({
    variant: "body-medium",
    label: author,
    color: "dark-gray",
    tag: "span",
  });

  const badgeElem = createBadge({
    variant: "category--black",
    text: category,
  });

  const titleElem = createText({
    variant: titleVariant,
    label: title,
    tag: "h2",
  });

  let descriptionElem = null;
  if (description) {
    descriptionElem = createText({
      variant: "body-medium",
      label: description,
    });
  }

  let taglineElem = null;
  if (tagline) {
    taglineElem = createText({
      variant: "h4",
      label: tagline,
      upperCase: true,
      tag: "span",
    });
  }

  const readingDurationElem = createText({
    variant: "body-medium",
    label: readingTime,
    color: "dark-gray",
  });

  const dateAuthorWrapper = createWrapper({ children: [dateElem, authorElem] });

  const badgeTaglineWrapper = createWrapper({
    classNames: ["card-content__badge-tagline-wrapper"],
    children: [badgeElem, taglineElem],
  });

  const dateAuthorBadgeWrapper = createWrapper({
    classNames: ["card-content__date-author-badge-wrapper"],
    children: [dateAuthorWrapper, badgeTaglineWrapper],
  });

  const contentClassNames = ["card-content"];
  if (titleVariant === "h1") {
    contentClassNames.push("card-content--blog-hero");
  }

  return createWrapper({
    classNames: contentClassNames,
    children: [
      dateAuthorBadgeWrapper,
      titleElem,
      descriptionElem,
      readingDurationElem,
    ],
  });
};

export default CardContent;
