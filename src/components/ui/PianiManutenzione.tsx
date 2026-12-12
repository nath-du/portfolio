import { motion, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import "./PianiManutenzione.css";

const piani = [
    {
        nome: "Base",
        prezzo: "€30",
        periodo: "/mese",
        annuale: "oppure €300/anno · 2 mesi gratuiti",
        features: [
            "Hosting e gestione del dominio",
            "Aggiornamenti settimanali di WordPress e plugin",
            "Backup giornalieri automatici",
            "Monitoraggio uptime 24/7",
            "Certificato SSL",
        ],
    },
    {
        nome: "Standard",
        prezzo: "€60",
        periodo: "/mese",
        annuale: "oppure €600/anno · 2 mesi gratuiti",
        inEvidenza: true,
        features: [
            "Tutto il piano Base",
            "30 min/mese di aggiornamenti contenuti",
            "Report mensile sulle performance",
        ],
    },
    {
        nome: "Completo",
        prezzo: "€80",
        periodo: "/mese",
        annuale: "oppure €800/anno · 2 mesi gratuiti",
        features: [
            "Tutto il piano Base",
            "1 ora/mese di aggiornamenti contenuti",
            "Report mensile sulle performance",
            "Ottimizzazione delle performance",
            "Controllo SEO trimestrale",
        ],
    },
];

const animazione: Variants = {
    nascosto: { opacity: 0, y: 30 },
    visibile: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" as const },
    }),
};

function PianiManutenzione() {
    return (
        <div className="piani">
            {piani.map((piano, i) => (
                <motion.div
                    key={piano.nome}
                    className={`piano ${piano.inEvidenza ? "piano--evidenza" : ""}`}
                    variants={animazione}
                    initial="nascosto"
                    whileInView="visibile"
                    viewport={{ once: true, margin: "-50px" }}
                    custom={i}
                >
                    {piano.inEvidenza && (
                        <span className="piano__badge">Più scelto</span>
                    )}
                    <h3 className="piano__nome">{piano.nome}</h3>
                    <div className="piano__prezzo">
                        {piano.prezzo}<span className="piano__periodo">{piano.periodo}</span>
                    </div>
                    <p className="piano__annuale">{piano.annuale}</p>
                    <ul className="piano__features">
                        {piano.features.map((f) => (
                            <li key={f}>
                                <Check size={16} strokeWidth={2.5} />
                                <span>{f}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </div>
    );
}

export default PianiManutenzione;