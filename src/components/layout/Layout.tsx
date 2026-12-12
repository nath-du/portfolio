import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
    return (
        <div className="layout-pagina">
            <Navbar />
            <main className="layout-contenuto">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;