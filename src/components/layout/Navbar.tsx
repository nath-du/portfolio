import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../ui/Logo";
import "./Navbar.css";

const vociMenu = [
    { testo: "Sviluppo web", path: "/sviluppo-web" },
    { testo: "Automazioni", path: "/automazioni" },
    { testo: "Server e reti", path: "/server-reti" },
    { testo: "Progetti", path: "/progetti" },
    { testo: "Contatti", path: "/contatti" },
];

const animazioneContenitore = {
    chiuso: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
    aperto: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const animazioneVoce = {
    chiuso: { y: 40, opacity: 0 },
    aperto: { y: 0, opacity: 1 },
};

function Navbar() {
    const [menuAperto, setMenuAperto] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setMenuAperto(false);
    }, [location.pathname]);

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setMenuAperto(false);
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuAperto ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuAperto]);

    return (
        <>
            {}
            <header className={`navbar ${menuAperto ? "navbar--aperto" : ""}`}>
                <div className="container navbar__inner">
                    <Link to="/" className="navbar__logo" aria-label="nath.dev — home">
                        <Logo />
                    </Link>
{}


                    {}
                    <button
                        className={`navbar__hamburger ${menuAperto ? "is-open" : ""}`}
                        onClick={() => setMenuAperto((v) => !v)}
                        aria-label={menuAperto ? "Chiudi menu" : "Apri menu"}
                        aria-expanded={menuAperto}
                    >
                        <span className="navbar__linea" />
                        <span className="navbar__linea" />
                    </button>
                </div>
            </header>

            {}
            <AnimatePresence>
                {menuAperto && (
                    <motion.div
                        className="menu-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.nav
                            className="menu-overlay__nav"
                            variants={animazioneContenitore}
                            initial="chiuso"
                            animate="aperto"
                            exit="chiuso"
                        >
                            <ul className="menu-overlay__lista">
                                {vociMenu.map((voce, i) => (
                                    <motion.li
                                        key={voce.path}
                                        variants={animazioneVoce}
                                        className="menu-overlay__voce"
                                    >
                                        <NavLink
                                            to={voce.path}
                                            className={({ isActive }) =>
                                                isActive ? "active" : ""
                                            }
                                        >
                                            <span className="menu-overlay__numero">
                                                0{i + 1}
                                            </span>
                                            <span className="menu-overlay__testo">
                                                {voce.testo}
                                            </span>
                                        </NavLink>
                                    </motion.li>
                                ))}
                            </ul>

                            {}
                            <motion.div
                                className="menu-overlay__footer"
                                variants={animazioneVoce}
                            >
                                <Link to="/contatti" className="menu-overlay__cta">
                                    Parliamone
                                </Link>
                            </motion.div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Navbar;