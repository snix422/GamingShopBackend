import { configureStore } from "@reduxjs/toolkit";
import { beforeEach, describe, expect, it, vi } from "vitest";
import cartReducer, { addToCart } from "./CartSlice";
import { cartItemFixture } from "../../test/fixtures";

vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

const createStore = () =>
  configureStore({
    reducer: {
      cartSlice: cartReducer,
    },
  });

describe("CartSlice", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("dodaje koszulkę do pustego koszyka", () => {
    const store = createStore();

    store.dispatch(addToCart(cartItemFixture));

    expect(store.getState().cartSlice.items).toEqual([
      { ...cartItemFixture, amount: 1 },
    ]);
  });

  it("zwiększa ilość, gdy ta sama koszulka i rozmiar są już w koszyku", () => {
    const store = createStore();

    store.dispatch(addToCart(cartItemFixture));
    store.dispatch(addToCart(cartItemFixture));

    expect(store.getState().cartSlice.items).toHaveLength(1);
    expect(store.getState().cartSlice.items[0]?.amount).toBe(2);
  });

  it("nie dodaje więcej sztuk niż dostępny stan rozmiaru", () => {
    const store = createStore();
    const limitedItem = { ...cartItemFixture, stock: 1 };

    store.dispatch(addToCart(limitedItem));
    store.dispatch(addToCart(limitedItem));

    expect(store.getState().cartSlice.items[0]?.amount).toBe(1);
  });
});
