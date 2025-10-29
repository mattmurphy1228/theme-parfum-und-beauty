import FeaturedHeading from "../../molecules/FeaturedHeading/FeaturedHeading";
import { createButtonGroup } from "../../molecules/ButtonGroup/ButtonGroup";
import "./MagazineHero.css";

const MagazineHero = ({ tagline, heading, buttons }) => {
  const magazineHero = document.createElement("section");
  magazineHero.classList.add("magazine-hero");

  const featuredHeading = FeaturedHeading({
    tagline,
    heading,
    color: "white"
  });

  const buttonGroup = createButtonGroup({
    buttons,
    role: "navigation",
    ariaLabel: "Magazin Navigation",
    justifyContent: "center",
  });

  magazineHero.appendChild(featuredHeading);
  magazineHero.appendChild(buttonGroup);

  return magazineHero;
};

export default MagazineHero;
