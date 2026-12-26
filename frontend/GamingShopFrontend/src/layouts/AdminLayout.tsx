import { Outlet } from "react-router-dom";
import Footer from "../components/layouts/Footer";
import Navbar from "../components/layouts/Navbar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AdminLayout;
