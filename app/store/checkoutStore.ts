import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  notes: string;
}

interface CheckoutStore {
  shipping: ShippingInfo;

  setShipping: (shipping: ShippingInfo) => void;

  clearShipping: () => void;
}

const initialShipping: ShippingInfo = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  region: "",
  notes: "",
};

export const useCheckoutStore = create<CheckoutStore>()(
  persist(
    (set) => ({
      shipping: initialShipping,

      setShipping: (shipping) =>
        set({
          shipping,
        }),

      clearShipping: () =>
        set({
          shipping: initialShipping,
        }),
    }),
    {
      name: "checkout-storage",
    },
  ),
);
