import { Outlet } from "react-router-dom";
// Navbar and footer imports
import AdminNavbar from "../Navbar/AdminNavbar";
import AdminFooter from "../Footer/AdminFooter";
const Layout = () => {

    // This is how we can structure our layout with a navbar and footer
    return <>
   <AdminNavbar/>
        <Outlet />
    <AdminFooter/>
    </>
}
export default Layout;