import { createAddress } from "../../molecules/Address/Address";
import { createText } from "../../atoms/Text/Text";
import { createButton } from "../../atoms/Button/Button";

import "./addresses.css";
import "../Orders/orders.css";

export const createAddresses = () => {
  const addresses = document.createElement("section");
  addresses.classList.add("addresses");

  const header = document.createElement("button");
  header.classList.add("orders__header");

  const backSvg = document.createElement("div");
  backSvg.classList.add("orders__header-svg");

  backSvg.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" fill="none">
    <path d="M7 14.9531L4 11.4532L1 7.95313L7 0.953126" stroke="black" stroke-width="1.5"/>
  </svg>
  `;

  const desktopBtn = createButton({ label: "addresse hinzufügen" });
  desktopBtn.classList.add("addresses__button--desktop");

  header.append(
    backSvg,
    createText({
      label: "Deine Adressen",
      variant: "h2",
      tag: "h2",
    }),
    desktopBtn
  );

  const mobileBtn = createButton({ label: "addresse hinzufügen" });
  mobileBtn.classList.add("addresses__button--mobile");

  addresses.append(header, mobileBtn);

  const holder = document.createElement("div");
  holder.classList.add("addresses__holder");

  for (let index = 0; index < 2; index += 1) {
    const addressItem = document.createElement("div");
    addressItem.classList.add("addresses__item");

    const addressHead = document.createElement("div");
    addressHead.classList.add("addresses__item-header");

    const edit1 = document.createElement("button");
    edit1.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
    <path d="M15.3125 5.95312H6C5.44772 5.95312 5 6.40084 5 6.95313V19.9531C5 20.5054 5.44772 20.9531 6 20.9531H19C19.5523 20.9531 20 20.5054 20 19.9531V10.4531" stroke="black" stroke-linecap="round"/>
    <path d="M10 15.9531L20 5.95312" stroke="black" stroke-linecap="round"/>
  </svg>
    `;

    const delete1 = document.createElement("button");
    delete1.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" viewBox="0 0 16 19" fill="none">
    <mask id="mask0_2254_14235" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="19">
      <path d="M15.875 0.953125H0.125V18.9531H15.875V0.953125Z" fill="white"/>
    </mask>
    <g mask="url(#mask0_2254_14235)">
      <path d="M0.125034 6.01623V4.78523C0.133434 4.57205 0.184385 4.3627 0.274889 4.1695C0.365393 3.9763 0.493623 3.80315 0.652034 3.66023C0.963993 3.36196 1.38046 3.19789 1.81203 3.20323H3.50003V2.64123C3.49538 2.41817 3.53666 2.19653 3.6213 1.99009C3.70593 1.78365 3.83213 1.59683 3.99203 1.44123C4.14751 1.28255 4.33384 1.15739 4.53953 1.07346C4.74522 0.989528 4.96593 0.948614 5.18803 0.953235H10.813C11.0361 0.948581 11.2577 0.989857 11.4642 1.0745C11.6706 1.15914 11.8574 1.28533 12.013 1.44523C12.1729 1.60083 12.2991 1.78765 12.3838 1.99409C12.4684 2.20053 12.5097 2.42217 12.505 2.64523V3.20323H14.193C14.6246 3.19789 15.0411 3.36196 15.353 3.66023C15.5114 3.80315 15.6397 3.9763 15.7302 4.1695C15.8207 4.3627 15.8716 4.57205 15.88 4.78523V6.01523C15.8759 6.31232 15.756 6.59607 15.546 6.80615C15.3359 7.01624 15.0521 7.1361 14.755 7.14023V16.7032C14.7589 17.0002 14.7033 17.295 14.5913 17.57C14.4793 17.8451 14.3132 18.0949 14.103 18.3047C13.8927 18.5145 13.6425 18.68 13.3672 18.7914C13.0919 18.9028 12.797 18.9578 12.5 18.9532H3.50003C3.20348 18.9571 2.90915 18.9016 2.63441 18.7899C2.35966 18.6782 2.11007 18.5126 1.90036 18.3029C1.69064 18.0932 1.52506 17.8436 1.41336 17.5689C1.30167 17.2941 1.24614 16.9998 1.25003 16.7032V7.14023C1.10237 7.14154 0.955994 7.11258 0.819951 7.05514C0.683907 6.99769 0.561075 6.91298 0.459034 6.80623C0.352408 6.70431 0.26777 6.58164 0.21033 6.44578C0.15289 6.30992 0.123862 6.16374 0.125034 6.01623ZM1.25003 6.01623H14.75V4.89023C14.753 4.81551 14.7404 4.74098 14.7132 4.67134C14.686 4.60169 14.6446 4.53844 14.5917 4.48556C14.5388 4.43268 14.4756 4.39131 14.4059 4.36407C14.3363 4.33682 14.2618 4.32428 14.187 4.32723H1.81203C1.73731 4.32428 1.66278 4.33682 1.59313 4.36407C1.52349 4.39131 1.46024 4.43268 1.40736 4.48556C1.35448 4.53844 1.31311 4.60169 1.28587 4.67134C1.25862 4.74098 1.24608 4.81551 1.24903 4.89023V6.01623H1.25003ZM2.37503 16.7032C2.37373 16.8509 2.40269 16.9973 2.46013 17.1333C2.51758 17.2694 2.60229 17.3922 2.70903 17.4942C2.81108 17.601 2.93391 17.6857 3.06995 17.7431C3.20599 17.8006 3.35237 17.8295 3.50003 17.8282H12.5C12.7971 17.8241 13.0809 17.7042 13.291 17.4942C13.501 17.2841 13.6209 17.0003 13.625 16.7032V7.14023H2.37503V16.7032ZM4.62503 3.20323H11.375V2.64123C11.378 2.56651 11.3654 2.49198 11.3382 2.42234C11.311 2.35269 11.2696 2.28944 11.2167 2.23656C11.1638 2.18368 11.1006 2.14231 11.0309 2.11507C10.9613 2.08782 10.8868 2.07528 10.812 2.07823H5.18703C5.11231 2.07528 5.03778 2.08782 4.96814 2.11507C4.89849 2.14231 4.83524 2.18368 4.78236 2.23656C4.72948 2.28944 4.68811 2.35269 4.66087 2.42234C4.63362 2.49198 4.62108 2.56651 4.62403 2.64123L4.62503 3.20323Z" fill="black"/>
      <path d="M4.6115 16.1633C4.46589 16.1633 4.32625 16.1055 4.2233 16.0025C4.12034 15.8995 4.0625 15.7599 4.0625 15.6143V9.3923C4.0625 9.24643 4.12044 9.10653 4.22359 9.00339C4.32673 8.90024 4.46663 8.84229 4.6125 8.84229C4.75837 8.84229 4.89826 8.90024 5.0014 9.00339C5.10455 9.10653 5.16249 9.24643 5.16249 9.3923V15.6163C5.16249 15.7619 5.10465 15.9015 5.00169 16.0045C4.89874 16.1074 4.7591 16.1653 4.61349 16.1653" fill="black"/>
      <path d="M8.00604 16.1633C7.86044 16.1633 7.72079 16.1055 7.61783 16.0025C7.51487 15.8995 7.45703 15.7599 7.45703 15.6143V9.3923C7.45703 9.24643 7.51499 9.10653 7.61813 9.00339C7.72128 8.90024 7.86115 8.84229 8.00702 8.84229C8.15289 8.84229 8.29279 8.90024 8.39594 9.00339C8.49908 9.10653 8.55704 9.24643 8.55704 9.3923V15.6163C8.55704 15.7619 8.4992 15.9015 8.39624 16.0045C8.29328 16.1074 8.15363 16.1653 8.00803 16.1653" fill="black"/>
      <path d="M11.3575 16.1633C11.2119 16.1633 11.0723 16.1055 10.9694 16.0025C10.8664 15.8995 10.8086 15.7599 10.8086 15.6143V9.3923C10.8086 9.24643 10.8665 9.10653 10.9697 9.00339C11.0728 8.90024 11.2127 8.84229 11.3586 8.84229C11.5045 8.84229 11.6444 8.90024 11.7475 9.00339C11.8506 9.10653 11.9086 9.24643 11.9086 9.3923V15.6163C11.9086 15.7619 11.8507 15.9015 11.7477 16.0045C11.6448 16.1074 11.5052 16.1653 11.3596 16.1653" fill="black"/>
    </g>
  </svg>
    `;

    const div = document.createElement("div");
    div.classList.add("addresses__svgs");

    div.append(edit1, delete1);

    if (index === 0) {
      addressHead.append(
        createText({
          label: "Hauptadresse",
          variant: "body-black",
          tag: "span",
        })
      );
    } else {
      addressHead.append(
        createText({
          label: "Adresse",
          variant: "body-black",
          tag: "span",
        })
      );
    }

    addressHead.append(div);

    addressItem.append(addressHead, createAddress({}));

    holder.append(addressItem);
  }
  addresses.append(holder);

  return addresses;
};
