import { createText } from "../../atoms/Text/Text";

import "./pdp-usps.css";

export const createPDPUsps = ({
  usps = [
    "Kostenloser Versand mit DHL ab 200€",
    "Gratis Rücklieferung",
    "Mit Liebe Handverpackt",
    "Inklusive 3 Gratisproben",
  ],
}) => {
  const pdpUsps = document.createElement("div");
  pdpUsps.classList.add("pdp-usps");

  usps.forEach((usp) => {
    const pdpUsp = document.createElement("div");
    pdpUsp.classList.add("pdp-usp");

    pdpUsp.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
    <g clip-path="url(#clip0_1991_1191)">
        <path d="M8 0.953125C3.58175 0.953125 0 4.53487 0 8.95312C0 13.3716 3.58175 16.9531 8 16.9531C12.4185 16.9531 16 13.3716 16 8.95312C16 4.53487 12.4185 0.953125 8 0.953125ZM8 15.9689C4.14025 15.9689 1 12.8129 1 8.95309C1 5.09334 4.14025 1.95309 8 1.95309C11.8597 1.95309 15 5.09336 15 8.95309C15 12.8128 11.8597 15.9689 8 15.9689ZM11.1927 6.02588L6.49898 10.7491L4.38523 8.63538C4.18998 8.44012 3.87348 8.44012 3.67798 8.63538C3.48273 8.83063 3.48273 9.14713 3.67798 9.34237L6.15273 11.8174C6.34798 12.0124 6.66448 12.0124 6.85998 11.8174C6.88248 11.7949 6.90175 11.7704 6.91925 11.7449L11.9003 6.73311C12.0953 6.53786 12.0953 6.22136 11.9003 6.02588C11.7048 5.83063 11.3883 5.83063 11.1927 6.02588Z" fill="black"/>
    </g>
    <defs>
        <clipPath id="clip0_1991_1191">
        <rect width="16" height="16" fill="white" transform="translate(0 0.953125)"/>
        </clipPath>
    </defs>
    </svg>
    `;

    pdpUsp.append(
      createText({ label: usp, tag: "span", variant: "body-light" })
    );
    pdpUsps.append(pdpUsp);
  });

  return pdpUsps;
};
