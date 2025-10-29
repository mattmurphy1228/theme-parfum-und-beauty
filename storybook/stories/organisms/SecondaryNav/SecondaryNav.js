import { createText } from "../../atoms/Text/Text";

import { createSimpleDropdown } from "../../molecules/SimpleDropdown/SimpleDropdown";
import "./secondary-nav.css";

export const createSecondaryNav = ({
  announcement = "DHL Express: Lieferung in nur einem Werktag",
  dropdownLanguageHead = "Deutsch",
  dropdownLanguage = ["Französisch", "Englisch"],
  dropdownMoneyHead = "EUR €",
  dropdownMoney = ["Dollar $"],
}) => {
  const secondaryNav = document.createElement("section");
  secondaryNav.classList.add("secondary-nav");

  const secondaryNavContent = document.createElement("div");
  secondaryNavContent.classList.add("secondary-nav__content", "page-width");

  const dropdownHolder = document.createElement("div");
  dropdownHolder.classList.add("secondary-nav__dropdown-holder");

  dropdownHolder.append(
    createSimpleDropdown({
      dropdownHead: dropdownMoneyHead,
      dropdownItems: dropdownMoney,
    }),
    createSimpleDropdown({
      dropdownHead: dropdownLanguageHead,
      dropdownItems: dropdownLanguage,
    })
  );

  secondaryNavContent.append(
    createText({ label: announcement, variant: "body-light", tag: "span" }),
    dropdownHolder
  );

  secondaryNav.append(secondaryNavContent);

  return secondaryNav;
};
