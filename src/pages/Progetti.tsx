import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { tuttiProgetti } from "../data/tuttiProgetti";
import "./Progetti.css";

const animazioneCard: Variants = {
    nascosto: { opacity: 0, y: 30 },
    visibile: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
    }),
};

function Progetti() {
    return (
        <div className="progetti-pagina">

            <header className="progetti-header">
                <div className="container">
                    <span className="progetti-header__etichetta">Portfolio</span>
                    <h1 className="progetti-header__titolo">Progetti online.</h1>
                    <p className="progetti-header__descrizione">
                        Una selezione di siti web, estensioni e automazioni realizzate per attività locali, professionisti e aziende.
                    </p>
                </div>
            </header>

            <section className="progetti-griglia sezione">
                <div className="container progetti-griglia__inner">
                    {tuttiProgetti.map((progetto, i) => (
                        <motion.article
                            key={progetto.id}
                            className="progetto-card"
                            variants={animazioneCard}
                            initial="nascosto"
                            whileInView="visibile"
                            viewport={{ once: true, margin: "-50px" }}
                            custom={i}
                        >
                            <a 
                                href={progetto.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="progetto-card__immagine-wrapper"
                            >
                                <img 
                                    src={progetto.immagine} 
                                    alt={progetto.titolo}
                                    className="progetto-card__immagine"
                                    loading="lazy"
                                />
                                <div className="progetto-card__overlay">
                                    <span>Apri progetto →</span>
                                </div>
                            </a>
                            
                            <div className="progetto-card__contenuto">
                                <h2 className="progetto-card__titolo">{progetto.titolo}</h2>
                                <p className="progetto-card__descrizione">{progetto.descrizione}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            <section className="progetti-cta sezione">
                <div className="container progetti-cta__inner">
                    <h2 className="progetti-cta__titolo">Il prossimo progetto sarà il tuo?</h2>
                    <p className="progetti-cta__descrizione">
                        Raccontami la tua idea. Rispondo entro 24 ore con una proposta concreta.
                    </p>
                    <Link to="/contatti" className="btn btn--primario">
                        Parliamone
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Progetti;