import { createBlogCard } from "../../molecules/BlogCard/BlogCard";

import "./blog-section.css";

export const createBlogSection = () => {
  const blogSection = document.createElement("section");
  blogSection.classList.add("blog-section");

  blogSection.append(
    createBlogCard({
      onSection: true,
      linkText: "shoppen",
      upperHeading: "Clean beauty",
    }),
    createBlogCard({
      onSection: true,
      linkText: "shoppen",
      upperHeading: "Clean beauty",
    })
  );

  return blogSection;
};
