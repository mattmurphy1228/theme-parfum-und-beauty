import { createMenu } from "../../molecules/Menu/Menu";
import { createImage } from "../../atoms/Image/Image";

import { createPaymentAndDelivery } from "../../molecules/PaymentAndDelivery/PaymentAndDelivery";
import { createSocials } from "../../molecules/Socials/Socials";

import "./footer.css";

export const createFooter = () => {
  const footer = document.createElement("footer");
  footer.classList.add("footer", "page-width");

  const logo = createImage({ srcDesktop: "/logo.svg", className: "contain" });
  logo.classList.add("footer__logo");

  const contact = `
  <div class="footer-contact">
  <p class="body-black">DAS PARFUM AND BEAUTY DISTRIBUTION 1912 GMBH</p>
  <div class="footer-contact__content">
    <div class="footer-contact__item">
      <p class="body-light">
        Zum Quellenpark 21 <br>
        65812 Bad Soden am Taunus
      </p>
    </div>
    <div class="footer-contact__item">
      <span class="body-medium">Geschäftsführung:</span>
      <p class="body-light">Liljana Turbic-Jasarovska</p>
    </div>
    <div class="footer-contact__item">
      <span class="body-medium">Telefon: <span class="telefon-text">+49 (0) 6196 7668264</span></span>
      
    </div>
    <div class="footer-contact__item">
      <span class="body-medium">Email: <span class="telefon-text">shop@dasparfum-beauty.de</span></span>
      
    </div>
  </div>
</div>
  `;

  const store = `
    <div class="footer-contact__content">
  <p class="body-black">DPAB STORE</p>
  <div class="footer-contact__item">
    <p class="body-light">
      Zum Quellenpark 21 <br>
      65812 Bad Soden am Taunus
    </p>
  </div>
  <div class="footer-contact__item">
    <span class="body-medium">Öffnungszeiten:</span>
    <p class="body-light">Mo-Fr 10:00-17:30 Uhr</p>
  </div>
</div>
  `;

  const account = createMenu({
    menu: {
      title: "Mein Konto",
      sublinks: [
        "Registrieren",
        "Login",
        "Nutzerdaten",
        "Warenkorb",
        "Zur Kasse",
        "Wishlist",
      ],
    },
  });

  const onlineShop = createMenu({
    menu: {
      title: "Onlineshop",
      sublinks: ["Marken", "Gutscheine", "Kontakt", "Über uns", "Newsletter"],
    },
  });

  const footerTop = document.createElement("div");
  footerTop.classList.add("footer__top");

  const socials = document.createElement("div");
  socials.classList.add("footer__socials");

  socials.append(logo, createSocials({}));

  const footerMobile = document.createElement("div");
  footerMobile.classList.add("footer--mobile");

  const footerLeft = document.createElement("div");
  const footerRight = document.createElement("div");
  footerLeft.classList.add("footer__column");
  footerRight.classList.add("footer__column");

  footerLeft.innerHTML += contact;
  footerLeft.append(account);

  footerRight.innerHTML += store;
  footerRight.append(onlineShop);

  footerMobile.append(footerLeft, footerRight);

  footerTop.append(socials, footerMobile);

  const contactStore = document.createElement("div");
  contactStore.classList.add("footer__column", "footer--desktop");
  contactStore.innerHTML += contact + store;

  const onlineShopColumn = onlineShop.cloneNode(true);
  onlineShopColumn.classList.add("footer--desktop");

  const accountColumn = account.cloneNode(true);
  accountColumn.classList.add("footer--desktop");

  footerTop.append(contactStore, onlineShopColumn, accountColumn);

  footer.append(footerTop, createPaymentAndDelivery({}));

  return footer;
};
