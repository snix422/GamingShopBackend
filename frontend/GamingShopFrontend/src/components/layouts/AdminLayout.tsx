import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AdminLayout = () => {
  return (
    <main className="font-sans">
      <Navbar />
      <Outlet />
      <Footer />
    </main>
  );
};

export default AdminLayout;
