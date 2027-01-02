import type { CartItemType } from "../../types/CartItem";
import type { CartItemPayload } from "../../types/CartItem";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { toast } from "sonner";

export type CartItemIdentifier = {
  id: CartItemType["id"]; // automatycznie pobierze dokładny typ id z CartItemType (number lub string)
  size: string;
};

export type initialStateType = {
  items: CartItemType[];
};

const initialState: initialStateType = {
  items: [],
};

const cartSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<CartItemPayload | CartItemType>,
    ) => {
      const cartItem = state.items.find(
        (item: CartItemType | CartItemPayload) =>
          item.id === action.payload.id && item.size == action.payload.size,
      );
      if (cartItem) {
        if (cartItem.amount >= cartItem.stock) {
          toast.error("Brak wystarczającej liczby sztuk w tym rozmiarze.");
          return;
        }

        state.items = state.items.map((item: CartItemType) =>
          item.id == action.payload.id && item.size == action.payload.size
            ? { ...item, amount: cartItem.amount + 1 }
            : item,
        );
      } else {
        if ((action.payload.stock ?? 0) <= 0) {
          toast.error("Ten rozmiar jest chwilowo niedostępny.");
          return;
        }

        const newItem = { ...action.payload, amount: 1 };
        state.items.push(newItem);
      }
      toast.success("Koszulka została dodana do koszyka.");
    },
    decreaseAmount: (state, action: PayloadAction<CartItemIdentifier>) => {
      const existItem = state.items.find(
        (item: CartItemType) =>
          item.id === action.payload.id && item.size === action.payload.size,
      );
      console.log(existItem, "remove");
      if (!existItem) {
        toast.error("Nie znaleziono koszulki do usunięcia");
        return;
      }
      if (existItem.amount <= 1) {
        state.items = state.items.filter(
          (item: CartItemType) =>
            !(
              item.id === action.payload.id && item.size === action.payload.size
            ),
        );
        toast("Koszulka została usunięta z koszyka.", {
          icon: "ℹ️",
        });
        return;
      }
      const newCart = state.items.map((item: CartItemType) =>
        item.id === existItem.id && item.size === existItem.size
          ? { ...item, amount: existItem.amount - 1 }
          : item,
      );
      state.items = newCart;
      toast("Zmniejszono liczbę sztuk w koszyku.", {
        icon: "ℹ️",
      });
    },
    removeFromCart: (state, action: PayloadAction<CartItemIdentifier>) => {
      console.log(state.items);
      const newCart = state.items.filter(
        (item: CartItemType) =>
          !(item.id === action.payload.id && item.size === action.payload.size),
      );
      state.items = newCart;
      toast("Koszulka została usunięta z koszyka.", {
        icon: "ℹ️",
      });
    },
    clearCart: (state) => {
      state.items = [];
      toast("Koszyk został opróżniony.", {
        icon: "ℹ️",
      });
    },
  },
});

export const { addToCart, decreaseAmount, removeFromCart, clearCart } =
  cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cartSlice.items;
/*export const selectItemAmount = (state:RootState) => 
    state.cartSlice.items.reduce((accumulator:number,currentItem:CartItemType)=> accumulator + currentItem?.amount,0)*/
export const selectTotalPrice = (state: RootState) =>
  state.cartSlice.items.reduce(
    (accumulator: number, currentItem: CartItemType) =>
      accumulator + currentItem?.price * currentItem?.amount,
    0,
  );
export default cartSlice.reducer;
