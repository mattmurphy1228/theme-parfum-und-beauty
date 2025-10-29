import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import { createStepOrParagraph } from "../../molecules/StepOrParagraph/StepOrParagraph";

import "./beauty-routine.css";

export const createBeautyRoutine = () => {
  const routine = document.createElement("section");
  routine.classList.add("beauty-routine", "page-width");

  const text = createText({
    label: "Meine Beauty Routine",
    variant: "h1",
    tag: "h1",
  });
  text.classList.add("beauty-routine__heading");
  routine.append(text);

  const layout = document.createElement("div");
  layout.classList.add("beauty-routine__layout");

  const pic = createImage({ srcDesktop: "/Liljana.png", className: "cover" });
  pic.classList.add("beauty-routine__image");

  const picContainer = document.createElement("div");
  picContainer.classList.add("beauty-routine__image-container");
  picContainer.append(pic);

  const steps = document.createElement("div");
  steps.classList.add("beauty-routine__steps");

  steps.append(
    createStepOrParagraph({}),
    createStepOrParagraph({}),
    createStepOrParagraph({})
  );

  layout.append(picContainer, steps);

  routine.append(layout);

  return routine;
};
