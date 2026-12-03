import { Outlet } from "react-router-dom";
import Cart from "./components/Cart";

function Layout() {
  return (
    <>
      <Outlet />
      <Cart />
    </>
  );
}

export default Layout;
