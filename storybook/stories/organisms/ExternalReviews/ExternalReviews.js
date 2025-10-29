import { createExternalReview } from "../../molecules/ExternalReview/ExternalReview";
import { createText } from "../../atoms/Text/Text";

import "./external-reviews.css";

export const createExternalReviews = ({ title = "Top bewertet!" }) => {
  const extReviews = document.createElement("section");
  extReviews.classList.add("external-reviews", "page-width");

  const reviews = document.createElement("div");
  reviews.classList.add("external-reviews__reviews");

  reviews.append(
    createExternalReview({}),
    createExternalReview({
      title: "Wir sind ein 5/5 Sterne Shop! <br>★★★★★",
      text: "„Der supernette Kundenservice, die prompte Lieferung, und natürlich das edle, sorgfältig verpackte Nischen-Parfum an sich, […]. Ich kann Das Parfum & Beauty also wärmstens weiterempfehlen :)“",
      image: "/google.svg",
    }),
    createExternalReview({
      title: "Powerfrau. Perfume. Porsche",
      text: "Wir leben im Zeitalter des Zuviel. Newsfeed, Netflix, Insta & Co: Ständig poppt etwas Neues auf. Zum Glück gibt es Liljana Jasarovska. Sie hat mit „Das Parfum & Beauty“ eine Nische geschaffen, die perfekt in unsere Zeit passt: Qualität statt Masse, Stil statt zu viel.",
      image: "/porsche.svg",
    })
  );
  extReviews.append(
    createText({ label: title, tag: "h2", variant: "h2" }),
    reviews
  );

  return extReviews;
};
