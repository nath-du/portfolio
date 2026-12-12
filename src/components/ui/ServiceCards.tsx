import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { Code2, Workflow, Server } from "lucide-react";
import "./ServiceCards.css";

const servizi = [
{
    id: "sviluppo-web",
    titolo: "Sviluppo web",
    descrizione: "Vetrine e siti per qualsiasi attività, anche a partire da 50 €. Prenotazioni, pagamenti online e tutto quello che serve per farti trovare e prenotare dai clienti.",
    icona: Code2,
    link: "/sviluppo-web",
},
{
    id: "automazioni",
    titolo: "Automazioni",
    descrizione: "Dashboard, gestionali e sistemi automatici che ti tolgono il lavoro ripetitivo: dai preventivi che si generano e si inviano da soli alla gestione degli ordini.",
    icona: Workflow,
    link: "/automazioni",
},
{
    id: "server-reti",
    titolo: "Supporto Hardware, Server e Reti",
    descrizione: "Server Linux con Docker, backup automatici e monitoraggio attivo. Cassa, POS, registratori e stampanti termiche: ti dico cosa comprare, lo fornisco e lo configuro.",
    icona: Server,
    link: "/server-reti",
},

];

const animazioneCard: Variants = {
    nascosto: { opacity: 0, y: 30 },
    visibile: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
};

function ServiceCards() {
    return (
        <section className="service-cards sezione">
            <div className="container">
                <h2 className="service-cards__titolo">Cosa posso offrirti:</h2>
                
                <div className="service-cards__griglia">
                    {servizi.map((servizio, i) => {
                        const Icona = servizio.icona; 

                        return (
                            <motion.div
                                key={servizio.id}
                                className="service-card"
                                variants={animazioneCard}
                                initial="nascosto"
                                whileInView="visibile"
                                viewport={{ once: true, margin: "-50px" }}
                                custom={i}
                            >
                                <div className="service-card__icona-wrapper">
                                    <Icona size={32} strokeWidth={1.5} />
                                </div>
                                
                                <h3 className="service-card__titolo">{servizio.titolo}</h3>
                                <p className="service-card__descrizione">{servizio.descrizione}</p>
                                
                                <Link to={servizio.link} className="service-card__link">
                                    Scopri di più
                                    <span className="service-card__freccia">→</span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default ServiceCards;