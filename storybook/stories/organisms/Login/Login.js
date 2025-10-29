import { createButton } from "../../atoms/Button/Button";

import { createText } from "../../atoms/Text/Text";

import "./login.css";

export const createLogin = () => {
  const login = document.createElement("section");
  login.classList.add("login", "page-width");

  const email = document.createElement("label");
  email.classList.add("default-input-group");

  email.append(
    createText({
      label: "Email",
      tag: "span",
      variant: "body-medium",
    })
  );

  const emailInput = document.createElement("input");
  emailInput.classList.add("default-text-input");
  emailInput.type = "email";
  emailInput.placeholder = "Email";

  email.append(emailInput);

  const password = document.createElement("label");
  password.classList.add("default-input-group");

  password.append(
    createText({
      label: "Passwort",
      tag: "span",
      variant: "body-medium",
    })
  );

  const passwordInput = document.createElement("input");
  passwordInput.classList.add("default-text-input");
  passwordInput.type = "password";
  passwordInput.placeholder = "Passwort";

  password.append(passwordInput);

  const passwordHolder = document.createElement("div");
  passwordHolder.classList.add("form__password-holder");

  passwordHolder.append(
    password,
    createText({
      label: "Passwort vergessen?",
      tag: "span",
      variant: "body-medium",
      underline: true,
    })
  );

  const buttonHolder = document.createElement("div");
  buttonHolder.classList.add("login__button-wrapper");

  const div = document.createElement("div");
  div.append(
    createText({
      label: "Neuer Kunde? ",
      tag: "span",
      variant: "body-light",
    }),
    createText({
      label: "Ein Konto erstellen",
      tag: "span",
      variant: "body-medium",
      underline: true,
    })
  );

  buttonHolder.append(
    createButton({
      label: "anmelden",
      href: "#",
    }),
    div
  );

  login.append(
    createText({
      label: "Kundenkonto",
      tag: "h2",
      variant: "h2",
      textAlign: "center",
    }),
    email,
    passwordHolder,
    buttonHolder
  );

  return login;
};
