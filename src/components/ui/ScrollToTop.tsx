import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// # Riporta scroll in cima ad ogni cambio pagina
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default ScrollToTop;