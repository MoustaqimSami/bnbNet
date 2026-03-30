import { Outlet } from "react-router-dom";
// Navbar and footer imports
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
const Layout = () => {

    // This is how we can structure our layout with a navbar and footer
    return <>
   <Navbar/>
        <Outlet />
    <Footer/>
    </>
}
export default Layout;