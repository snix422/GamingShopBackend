import { createBrowserRouter, Navigate } from "react-router-dom";
import SuspenseLayout from "../components/layouts/SuspenseLayout";
import MainLayout from "../components/layouts/MainLayout";
import ErrorState from "../components/layouts/ErrorState";
import Home from "../pages/Home";
import ProductPage from "../pages/ProductPage";
import ShopPage from "../pages/ShopPage";
import SearchResultPage from "../pages/SearchResultPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProtectedRoutes from "./ProtectedRoutes";
import AdminDashboardPage from "../pages/AdminDashboardPage";
import OrdersPage from "../pages/OrdersPage";
import ProfilePage from "../pages/ProfilePage";
import AdminLayout from "../layouts/AdminLayout";

export const router = createBrowserRouter([
  // 1. GŁÓWNY SKLEP (MainLayout)
  {
    path: "/",
    element: (
      <SuspenseLayout>
        <MainLayout />
      </SuspenseLayout>
    ),
    errorElement: <ErrorState />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <ShopPage /> },
      { path: "products/:id", element: <ProductPage /> },
      { path: "search", element: <SearchResultPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },

      // Strefa zalogowanego klienta (wewnątrz MainLayout)
      {
        element: <ProtectedRoutes />,
        children: [
          { path: "profile", element: <ProfilePage /> },
          { path: "orders", element: <OrdersPage /> },
        ],
      },
    ],
  },

  // 2. PANEL ADMINA (osobny AdminLayout, poza MainLayout)
  {
    path: "/admin",
    element: <ProtectedRoutes allowedRoles={["Admin"]} />,
    errorElement: <ErrorState />,
    children: [
      {
        element: (
          <SuspenseLayout>
            <AdminLayout />
          </SuspenseLayout>
        ),
        children: [{ index: true, element: <AdminDashboardPage /> }],
      },
    ],
  },

  // 3. PRZEKIEROWANIE DLA NIEISTNIEJĄCYCH ADRESÓW
  { path: "*", element: <Navigate to="/" replace /> },
]);
