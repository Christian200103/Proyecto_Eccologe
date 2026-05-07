import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  const location = useLocation();

  const ocultarNavbar = 
    location.pathname === "/login" || 
    location.pathname === "/register";

  return (
    <>
      {!ocultarNavbar && <Navbar />}
      <Outlet />
    </>
  );
}

export default Layout;