import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../lib/queryClient";
import { RouterProvider } from "react-router-dom";
import { router } from "../routes/routes";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import { store } from "../redux/store";

const AppProvider = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <RouterProvider router={router} />
        <Toaster richColors position="top-right" />
      </Provider>
    </QueryClientProvider>
  );
};

export default AppProvider;
