import ImageAndContent from "../../molecules/ImageAndContent/ImageAndContent";
import "./CoverStory.css";

const CoverStory = ({
  src,
  date,
  tagline,
  heading,
  buttonText,
  callToActionText,
  isImageOverlapping = true,
}) => {
  const coverStoryElem = document.createElement("div");
  coverStoryElem.classList.add("cover-story");

  const imageAndContentElem = ImageAndContent({
    src,
    date,
    tagline,
    heading,
    buttonText,
    callToActionText,
    isImageOverlapping
  });

  coverStoryElem.appendChild(imageAndContentElem);

  return coverStoryElem;
};

export default CoverStory;
