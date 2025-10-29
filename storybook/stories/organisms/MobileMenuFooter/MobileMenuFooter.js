import { createSocials } from "../../molecules/Socials/Socials";
import { createText } from "../../atoms/Text/Text";

import "./mobile-menu-footer.css";

export const createMobileMenuFooter = () => {
  const mobileMenuFooter = document.createElement("footer");
  mobileMenuFooter.classList.add("mobile-menu-footer");

  const email = createText({
    label: "shop@dasparfum-beauty.de",
    tag: "span",
    variant: "body-light",
    underline: true,
  });
  const emailAnchor = document.createElement("a");
  emailAnchor.href = `mailto:shop@dasparfum-beauty.de`;
  emailAnchor.append(email);

  const phone = createText({
    label: "+49 (0) 6196 . 766 82 64",
    tag: "span",
    variant: "body-light",
    underline: true,
  });
  const telAnchor = document.createElement("a");
  telAnchor.href = `tel:+49(0)6196.7668264`;
  telAnchor.append(phone);

  mobileMenuFooter.append(emailAnchor, telAnchor, createSocials({}));

  return mobileMenuFooter;
};
