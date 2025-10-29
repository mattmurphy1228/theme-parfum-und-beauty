import { createSecondaryNav } from "./SecondaryNav";

export default {
  title: "Organisms/SecondaryNav",
  tags: ["autodocs"],
  render: ({ ...args }) => createSecondaryNav({ ...args }),
  args: {
    announcement: "DHL Express: Lieferung in nur einem Werktag",
    dropdownLanguageHead: "Deutsch",
    dropdownLanguage: ["Französisch", "Englisch"],
    dropdownMoneyHead: "EUR €",
    dropdownMoney: ["Dollar $"],
  },
};

export const Default = {};
