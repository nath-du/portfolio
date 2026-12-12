import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./NotFound.css";

function NotFound() {
    return (
        <div className="notfound-pagina">
            {}
            <div className="notfound-sfondo">
                <div className="notfound-fibra notfound-fibra--1"></div>
                <div className="notfound-fibra notfound-fibra--2"></div>
                <div className="notfound-fibra notfound-fibra--3"></div>
                <div className="notfound-fibra notfound-fibra--4"></div>
            </div>

            <div className="notfound-contenuto">
                <motion.h1
                    className="notfound-titolo"
                    initial={{ opacity: 0, filter: "blur(20px)", scale: 0.9 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    404
                </motion.h1>

                <motion.p
                    className="notfound-sottotitolo"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    Questa pagina non esiste.
                </motion.p>

                <motion.p
                    className="notfound-descrizione"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    Forse il link è vecchio, o forse ti sei perso.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <Link to="/" className="btn btn--primario">
                        Torna alla home
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}

export default NotFound;