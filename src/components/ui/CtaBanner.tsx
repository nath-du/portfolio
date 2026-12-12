import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./CtaBanner.css";

function CtaBanner() {
    return (
        <section className="cta-banner">
            {}
            <div className="cta-banner__sfondo">
                <div className="cta-banner__griglia"></div>
                <div className="cta-banner__glow"></div>
            </div>

            <div className="container cta-banner__contenuto">
                <motion.h2 
                    className="cta-banner__titolo"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Hai un progetto in mente?
                </motion.h2>
                
                <motion.p 
                    className="cta-banner__descrizione"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    Rispondo entro 24 ore con una proposta concreta su tempi e costi.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Link to="/contatti" className="cta-banner__bottone">
                        <span>Parliamone</span>
                        <div className="cta-banner__bottone-shine"></div>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

export default CtaBanner;