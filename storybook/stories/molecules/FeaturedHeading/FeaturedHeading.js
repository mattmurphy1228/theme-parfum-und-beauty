import { createText } from "../../atoms/Text/Text";
import "./FeaturedHeading.css";

const formatDateToISO = (dateString) => {
  const [day, month, year] = dateString.split(".");
  return `${year}-${month}-${day}`;
};

const FeaturedHeading = ({ tagline, heading, date, color = "black" }) => {
  const featuredHeading = document.createElement("div");
  featuredHeading.classList.add("featured-heading");

  if (date) {
    const dateElem = createText({
      tag: "time",
      label: date,
      variant: "body-medium",
      color: "dark-gray",
    });

    dateElem.setAttribute("datetime", formatDateToISO(date));
    dateElem.classList.add("featured-heading__date");
    featuredHeading.appendChild(dateElem);
  }

  const taglineElem = createText({
    tag: "span",
    label: tagline,
    variant: "h4",
    color,
  });
  taglineElem.classList.add("featured-heading__tagline");

  if (!date) {
    taglineElem.classList.add("featured-heading__tagline--center");
  }

  const headingElem = createText({
    tag: "h1",
    label: heading,
    variant: "h1",
    color,
    textAlign: "center",
  });

  featuredHeading.appendChild(taglineElem);
  featuredHeading.appendChild(headingElem);

  return featuredHeading;
};

export default FeaturedHeading;
