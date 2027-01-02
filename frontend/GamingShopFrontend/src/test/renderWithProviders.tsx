import type { ReactElement, ReactNode } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import filterProducts from "../redux/slices/FilterProductsSlice";
import favoritesList from "../redux/slices/FavoritesListSlice";
import cart from "../redux/slices/CartSlice";

const createTestStore = () =>
  configureStore({
    reducer: {
      filterProductsSlice: filterProducts,
      favoritesListSlice: favoritesList,
      cartSlice: cart,
    },
  });

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

type RenderWithProvidersOptions = Omit<RenderOptions, "wrapper"> & {
  route?: string;
};

export const renderWithProviders = (
  ui: ReactElement,
  { route = "/", ...options }: RenderWithProvidersOptions = {},
) => {
  const store = createTestStore();
  const queryClient = createTestQueryClient();

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </QueryClientProvider>
    </Provider>
  );

  return {
    store,
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
};
