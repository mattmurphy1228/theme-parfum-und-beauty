import { createImage } from "../../atoms/Image/Image";

import { createStepOrParagraph } from "../../molecules/StepOrParagraph/StepOrParagraph";

import "../BeautyRoutine/beauty-routine.css";

export const createQuestion = ({ withoutImage = false }) => {
  const routine = document.createElement("section");
  routine.classList.add("beauty-routine", "page-width");

  const layout = document.createElement("div");
  layout.classList.add("beauty-routine__layout");

  const pic = createImage({
    srcDesktop: "/QuestionImage.png",
    className: "cover",
  });
  pic.classList.add("beauty-routine__image");

  const picContainer = document.createElement("div");
  picContainer.classList.add("beauty-routine__image-container");
  picContainer.append(pic);

  const steps = document.createElement("div");
  steps.classList.add("beauty-routine__steps");

  steps.append(
    createStepOrParagraph({}),
    createStepOrParagraph({ withProduct: false }),
    createStepOrParagraph({ withProduct: false, bigHeading: false })
  );

  if (withoutImage) {
    layout.append(steps);
  } else {
    layout.append(picContainer, steps);
  }

  routine.append(layout);

  return routine;
};
