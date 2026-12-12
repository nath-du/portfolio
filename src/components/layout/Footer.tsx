import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            {}
            <div className="footer__bg-text" aria-hidden="true">
                NATH.DEV
            </div>

            <div className="container footer__inner">
                {}
                <div className="footer__col footer__col--brand">
                    <Link to="/" className="footer__logo" aria-label="Torna alla home">
                        <Logo />
                    </Link>
                    <p className="footer__descrizione">
                        Siti web e automazioni per PMI. Integrazioni con gestionali, CRM e programmi che usi già.
                    </p>
                </div>

                {}
                <div className="footer__col">
                    <h4 className="footer__titolo">Servizi</h4>
                    <ul>
                        <li><Link to="/sviluppo-web">Sviluppo web</Link></li>
                        <li><Link to="/automazioni">Automazioni</Link></li>
                        <li><Link to="/server-reti">Server e reti</Link></li>
                    </ul>
                </div>

                {}
                <div className="footer__col">
                    <h4 className="footer__titolo">Agenzia</h4>
                    <ul>
                        <li><Link to="/progetti">Progetti</Link></li>
                        <li><Link to="/contatti">Contatti</Link></li>
                    </ul>
                </div>

                {}
                <div className="footer__col">
                    <h4 className="footer__titolo">Contatti</h4>
                    <ul>
                        <li><a href="mailto:nathdev10@outlook.com">Email</a></li>
                        <li><a href="tel:+393209367311">+39 320 936 7311</a></li>
                        <li>Padova, Veneto</li>
                    </ul>
                </div>
            </div>

            <div className="container footer__bottom">
                <p>© 2026 nath.dev. Tutti i diritti riservati.</p>
                <ul className="footer__legale">
                    <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                    <li><Link to="/cookie-policy">Cookie Policy</Link></li>
                </ul>
            </div>
        </footer>
    );
}

export default Footer;