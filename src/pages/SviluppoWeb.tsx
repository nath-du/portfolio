import { motion } from "framer-motion";
import ScrollStack, { ScrollStackItem } from "../components/ui/ScrollStack";
import ListaInclusa from "../components/ui/ListaInclusa";
import PianiManutenzione from "../components/ui/PianiManutenzione";
import CtaBanner from "../components/ui/CtaBanner";
import "./SviluppoWeb.css";

const stepProcesso = [
    {
        numero: "01",
        titolo: "Scoperta",
        meta: "30 min",
        descrizione: "Ci conosciamo. Ti faccio domande sul tuo business, sui tuoi clienti e sui tuoi obiettivi. Ti spiego come lavoro e cosa ricevi. Poi ti propongo un preventivo.",
    },
    {
        numero: "02",
        titolo: "Strategia",
        meta: "2 ore, incluse nel progetto",
        descrizione: "Dopo la firma del contratto analizzo concorrenti, storia e brand. Definiamo posizionamento, tono di voce e strategia SEO. Da qui partono tutti i testi e le pagine.",
    },
    {
        numero: "03",
        titolo: "Sviluppo",
        meta: "2 round di revisioni",
        descrizione: "Raccolgo i materiali grafici e scrivo i testi. Quando l'homepage è pronta te la mando: la approvi, poi procedo con le altre pagine.",
    },
    {
        numero: "04",
        titolo: "Pubblicazione",
        meta: "Il sito è online",
        descrizione: "Rivedi il sito completo e chiedi le ultime modifiche. Configuro dominio, hosting e SSL, poi il sito va online. Ricevi le credenziali e una guida per orientarti.",
    },
    {
        numero: "05",
        titolo: "Supporto",
        meta: "Opzionale",
        descrizione: "Aggiornamenti regolari, protezione dagli attacchi esterni, backup automatici. Me ne occupo io, tu non devi sapere nulla di tecnico.",
    },
];

function SviluppoWeb() {
    return (
        <div className="sviluppo-web">
            {}
            <section className="sw-hero">
                <div className="sw-hero__video-wrapper">
                    <video 
                        autoPlay 
                        loop 
                        muted 
                        playsInline 
                        className="sw-hero__video"
                    >
                        <source src="/assets/background-vid-websites.mp4" type="video/mp4" />
                    </video>
                    <div className="sw-hero__overlay"></div>
                </div>

                <div className="container sw-hero__inner">
                    <motion.span 
                        className="sw-hero__etichetta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        Sviluppo web
                    </motion.span>
                    <motion.h1 
                        className="sw-hero__titolo"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Siti web a Padova
                    </motion.h1>
                    <motion.p 
                        className="sw-hero__sottotitolo"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Un sito che funziona non è una spesa. Lavora per te ogni giorno.
                    </motion.p>
                    <motion.p 
                        className="sw-hero__descrizione"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        Seguo professionisti e piccole imprese di Padova e provincia. Una persona sola, dall'inizio alla fine.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <a href="#cosa-incluso" className="btn btn--primario">
                            Scopri cosa è incluso
                        </a>
                    </motion.div>
                </div>
            </section>

            {}
            <section className="sw-sezione sezione" id="cosa-incluso">
                <div className="container">
                    <h2>Cosa è incluso in ogni sito web</h2>
                    <p className="sw-intro">
                        Creo siti web, sicuri e veloci. Lavoro con professionisti e piccole imprese di Padova e provincia, e da remoto in tutta Italia.
                    </p>
                    <ListaInclusa />
                </div>
            </section>

{}
<section className="sw-sezione sezione sw-sezione--alt">
    <div className="container">
        <h2>Come lavoro in 6 fasi</h2>
        <p className="sw-intro">
            Ogni fase ha un tempo definito. Il tuo coinvolgimento è di circa 4 ore in tutto.
        </p>
        
        {}
        <ScrollStack useWindowScroll={true}>
            {stepProcesso.map((step) => (
                <ScrollStackItem key={step.numero}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spazio-sm)' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--orange)', fontFamily: 'var(--font-titoli)' }}>{step.numero}</span>
                        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--navy)', backgroundColor: 'var(--sand-muted)', padding: '4px 12px', borderRadius: '20px' }}>{step.meta}</span>
                    </div>
                    <h3 style={{ marginBottom: 'var(--spazio-xs)', color: 'var(--navy-darker)' }}>{step.titolo}</h3>
                    <p style={{ color: 'var(--navy)', opacity: 0.85, lineHeight: 1.6 }}>{step.descrizione}</p>
                </ScrollStackItem>
            ))}
        </ScrollStack>
    </div>
</section>

            {}
            <section className="sw-sezione sezione">
                <div className="container">
                    <h2>Manutenzione</h2>
                    <p className="sw-intro">
                        Un sito non aggiornato si rompe. Un plugin vecchio apre una falla, un backup mancante cancella i contenuti, un certificato SSL scaduto blocca il sito su Chrome. La riparazione costa più della manutenzione mensile.
                    </p>
                    <PianiManutenzione />
                </div>
            </section>

            {}
            <CtaBanner />
        </div>
    );
}

export default SviluppoWeb;