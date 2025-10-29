import { createPaymentAndDelivery } from "./PaymentAndDelivery";

export default {
  title: "Molecules/PaymentAndDelivery",
  tags: ["autodocs"],
  render: ({ ...args }) => createPaymentAndDelivery({ ...args }),
};

export const Default = {};
