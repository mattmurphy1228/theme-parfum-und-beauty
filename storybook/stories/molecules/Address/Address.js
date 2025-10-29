import { createText } from "../../atoms/Text/Text";

import "./address.css";

export const createAddress = () => {
  const address = document.createElement("address");
  address.classList.add("address");

  address.append(
    createText({
      label: "Andreas Erdmann",
      variant: "body-black",
      tag: "span",
    }),
    createText({
      label: "Berliner Promenade 1-2",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "12345 Saarbrücken",
      variant: "body-light",
      tag: "span",
    }),
    createText({
      label: "Deutschland",
      variant: "body-light",
      tag: "span",
    })
  );

  return address;
};
