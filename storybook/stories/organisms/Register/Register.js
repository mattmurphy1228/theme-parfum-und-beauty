import { createButton } from "../../atoms/Button/Button";

import { createText } from "../../atoms/Text/Text";

import "./register.css";
import "../Login/login.css";

export const createRegister = () => {
  const login = document.createElement("section");
  login.classList.add("login", "page-width");

  const firstName = document.createElement("label");
  firstName.classList.add("default-input-group");

  firstName.append(
    createText({
      label: "Email",
      tag: "span",
      variant: "body-medium",
    })
  );

  const firstNameInput = document.createElement("input");
  firstNameInput.classList.add("default-text-input");
  firstNameInput.type = "text";
  firstNameInput.placeholder = "Vorname";

  firstName.append(firstNameInput);

  const lastName = document.createElement("label");
  lastName.classList.add("default-input-group");

  lastName.append(
    createText({
      label: "Nachname",
      tag: "span",
      variant: "body-medium",
    })
  );

  const lastNameInput = document.createElement("input");
  lastNameInput.classList.add("default-text-input");
  lastNameInput.type = "text";
  lastNameInput.placeholder = "Nachname";

  lastName.append(lastNameInput);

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

  const passwordConfirm = document.createElement("label");
  passwordConfirm.classList.add("default-input-group");

  passwordConfirm.append(
    createText({
      label: "Passwort wiederholen",
      tag: "span",
      variant: "body-medium",
    })
  );

  const passwordInputConfirm = document.createElement("input");
  passwordInputConfirm.classList.add("default-text-input");
  passwordInputConfirm.type = "password";
  passwordInputConfirm.placeholder = "Passwort wiederholen";

  passwordConfirm.append(passwordInputConfirm);

  login.append(
    createText({
      label: "Konto Erstellen",
      tag: "h2",
      variant: "h2",
      textAlign: "center",
    }),
    firstName,
    lastName,
    email,
    password,
    passwordConfirm,
    createButton({
      label: "Registrieren",
      href: "#",
    }),
    createText({
      label: "Die Datenschutbestimmungen habe ich zur Kenntniss genommen.",
      tag: "span",
      variant: "body-light",
      color: "dark-gray",
    })
  );

  return login;
};
