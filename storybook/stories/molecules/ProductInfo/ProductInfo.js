import { createText } from "../../atoms/Text/Text";
import { createImage } from "../../atoms/Image/Image";

import "./product-info.css";

export const createProductInfo = () => {
  const productInfo = document.createElement("div");
  productInfo.classList.add("product-info");

  const vendorAnchor = document.createElement("a");
  vendorAnchor.append(
    createImage({
      srcDesktop: "VendorPDP.png",
      className: "product-info__vendor",
    })
  );
  productInfo.append(vendorAnchor);

  productInfo.append(
    createText({ label: "Woman in Gold", tag: "h1", variant: "h1" })
  );

  const review = document.createElement("div");
  review.classList.add("product-info__review");
  review.innerHTML = `
  <div style="display: flex">
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path d="M9.44363 14.2778L9.32453 14.2133L9.20543 14.2778L5.09632 16.5044C4.91336 16.6035 4.69645 16.4488 4.7306 16.2436L5.51923 11.5045L5.54028 11.378L5.44981 11.2871L2.09541 7.91703C1.95081 7.77176 2.03286 7.52378 2.23557 7.49342L6.85734 6.80124L6.98851 6.78159L7.04579 6.66196L9.09905 2.37398C9.18973 2.1846 9.45934 2.1846 9.55001 2.37398L11.6033 6.66196L11.6606 6.78159L11.7917 6.80124L16.4135 7.49342C16.6162 7.52378 16.6983 7.77176 16.5537 7.91703L13.1993 11.2871L13.1088 11.378L13.1298 11.5045L13.9185 16.2436C13.9526 16.4488 13.7357 16.6035 13.5527 16.5044L9.44363 14.2778Z" fill="black" stroke="black" stroke-width="0.5" />
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path d="M9.44363 14.2778L9.32453 14.2133L9.20543 14.2778L5.09632 16.5044C4.91336 16.6035 4.69645 16.4488 4.7306 16.2436L5.51923 11.5045L5.54028 11.378L5.44981 11.2871L2.09541 7.91703C1.95081 7.77176 2.03286 7.52378 2.23557 7.49342L6.85734 6.80124L6.98851 6.78159L7.04579 6.66196L9.09905 2.37398C9.18973 2.1846 9.45934 2.1846 9.55001 2.37398L11.6033 6.66196L11.6606 6.78159L11.7917 6.80124L16.4135 7.49342C16.6162 7.52378 16.6983 7.77176 16.5537 7.91703L13.1993 11.2871L13.1088 11.378L13.1298 11.5045L13.9185 16.2436C13.9526 16.4488 13.7357 16.6035 13.5527 16.5044L9.44363 14.2778Z" fill="black" stroke="black" stroke-width="0.5" />
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path d="M9.44363 14.2778L9.32453 14.2133L9.20543 14.2778L5.09632 16.5044C4.91336 16.6035 4.69645 16.4488 4.7306 16.2436L5.51923 11.5045L5.54028 11.378L5.44981 11.2871L2.09541 7.91703C1.95081 7.77176 2.03286 7.52378 2.23557 7.49342L6.85734 6.80124L6.98851 6.78159L7.04579 6.66196L9.09905 2.37398C9.18973 2.1846 9.45934 2.1846 9.55001 2.37398L11.6033 6.66196L11.6606 6.78159L11.7917 6.80124L16.4135 7.49342C16.6162 7.52378 16.6983 7.77176 16.5537 7.91703L13.1993 11.2871L13.1088 11.378L13.1298 11.5045L13.9185 16.2436C13.9526 16.4488 13.7357 16.6035 13.5527 16.5044L9.44363 14.2778Z" fill="black" stroke="black" stroke-width="0.5" />
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path d="M9.44363 14.2778L9.32453 14.2133L9.20543 14.2778L5.09632 16.5044C4.91336 16.6035 4.69645 16.4488 4.7306 16.2436L5.51923 11.5045L5.54028 11.378L5.44981 11.2871L2.09541 7.91703C1.95081 7.77176 2.03286 7.52378 2.23557 7.49342L6.85734 6.80124L6.98851 6.78159L7.04579 6.66196L9.09905 2.37398C9.18973 2.1846 9.45934 2.1846 9.55001 2.37398L11.6033 6.66196L11.6606 6.78159L11.7917 6.80124L16.4135 7.49342C16.6162 7.52378 16.6983 7.77176 16.5537 7.91703L13.1993 11.2871L13.1088 11.378L13.1298 11.5045L13.9185 16.2436C13.9526 16.4488 13.7357 16.6035 13.5527 16.5044L9.44363 14.2778Z" fill="black" stroke="black" stroke-width="0.5" />
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path d="M9.44363 14.2778L9.32453 14.2133L9.20543 14.2778L5.09632 16.5044C4.91336 16.6035 4.69645 16.4488 4.7306 16.2436L5.51923 11.5045L5.54028 11.378L5.44981 11.2871L2.09541 7.91703C1.95081 7.77176 2.03286 7.52378 2.23557 7.49342L6.85734 6.80124L6.98851 6.78159L7.04579 6.66196L9.09905 2.37398C9.18973 2.1846 9.45934 2.1846 9.55001 2.37398L11.6033 6.66196L11.6606 6.78159L11.7917 6.80124L16.4135 7.49342C16.6162 7.52378 16.6983 7.77176 16.5537 7.91703L13.1993 11.2871L13.1088 11.378L13.1298 11.5045L13.9185 16.2436C13.9526 16.4488 13.7357 16.6035 13.5527 16.5044L9.44363 14.2778Z" fill="black" stroke="black" stroke-width="0.5" />
    </svg>
  </div>
  `;
  review.append(
    createText({ label: "4,67 (31)", variant: "body-light", tag: "span" })
  );

  productInfo.append(review);

  const attributes = document.createElement("span");
  attributes.classList.add("product-info__attributes");
  attributes.innerText = "creamy , flowery , oriental , sweet";

  productInfo.append(attributes);

  productInfo.append(
    createText({
      label:
        "Die Früchte werden durch würzige Noten ergänzt und gewinnen so eine neue frische und unglaublich elegante Lebendigkeit.",
      tag: "p",
      variant: "body-light",
    })
  );

  const price = document.createElement("h3");
  price.classList.add("product-info__price");
  price.innerText = "138 €*";

  const priceInfo = document.createElement("div");
  priceInfo.classList.add("product-info__price-info");
  priceInfo.append(
    price,
    createText({
      label: "Preis inkl. 19% MwSt. zzgl. Versandkosten",
      tag: "span",
      variant: "body-light",
    })
  );

  productInfo.append(priceInfo);

  const notes = document.createElement("div");
  notes.classList.add("product-info__notes");

  for (let i = 0; i < 3; i += 1) {
    const note = document.createElement("div");
    note.classList.add("product-info__note");
    note.append(
      createText({ label: "Kopfnote", variant: "h4", tag: "span" }),
      createText({
        label: "Bergamot, Mandarin",
        variant: "body-light",
        tag: "span",
      })
    );
    notes.append(note);
  }
  productInfo.append(notes);

  const inhalt = document.createElement("div");

  inhalt.append(
    createText({
      label: "Inhalt: ",
      variant: "body-medium",
      tag: "span",
      color: "dark-gray",
    }),
    createText({
      label: "100ml",
      variant: "body-light",
      tag: "span",
    })
  );

  productInfo.append(inhalt);

  return productInfo;
};
