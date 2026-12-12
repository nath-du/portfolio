import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ui/ScrollToTop";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import SviluppoWeb from "./pages/SviluppoWeb";
import Automazioni from "./pages/Automazioni";
import ServerReti from "./pages/ServerReti";
import Progetti from "./pages/Progetti";
import Contatti from "./pages/Contatti";
import NotFound from "./pages/NotFound";

function ExternalRedirect({ to }: { to: string }) {
    useEffect(() => {
        window.location.replace(to);
    }, [to]);
    return null;
}

function App() {
    return (
        <>
            <ScrollToTop />

            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/sviluppo-web" element={<SviluppoWeb />} />
                    <Route path="/automazioni" element={<Automazioni />} />
                    <Route path="/server-reti" element={<ServerReti />} />
                    <Route path="/progetti" element={<Progetti />} />
                    <Route path="/contatti" element={<Contatti />} />

                    <Route path="/cookie-policy" element={<ExternalRedirect to="/cookie-policy.html" />} />
                    <Route path="/privacy-policy" element={<ExternalRedirect to="/privacy-policy.html" />} />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
