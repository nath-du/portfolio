import { motion, type Variants } from "framer-motion";
import { PenLine, Palette, Smartphone, ShieldCheck, Server, Search } from "lucide-react";
import "./ListaInclusa.css";

const inclusi = [
    { icona: PenLine, titolo: "Web copywriting", testo: "Scrivo io i testi del sito, allineati al tuo brand e ottimizzati per Google." },
    { icona: Palette, titolo: "Design con revisioni", testo: "Nessun template generico: il sito è progettato attorno alla tua identità visiva." },
    { icona: Smartphone, titolo: "Ottimizzato per mobile", testo: "Visibile correttamente su ogni dispositivo: smartphone, tablet, computer." },
    { icona: ShieldCheck, titolo: "Veloce e sicuro", testo: "Ottimizzato per caricarsi rapidamente, protetto da SSL." },
    { icona: Server, titolo: "Dominio e hosting", testo: "Dominio e hosting configurati, la parte tecnica è inclusa." },
    { icona: Search, titolo: "SEO di base", testo: "Farti trovare su Google da chi cerca a Padova e provincia." },
];

const animazione: Variants = {
    nascosto: { opacity: 0, y: 20 },
    visibile: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
    }),
};

function ListaInclusa() {
    return (
        <div className="lista-inclusa">
            {inclusi.map((item, i) => {
                const Icona = item.icona;
                return (
                    <motion.div
                        key={item.titolo}
                        className="lista-inclusa__item"
                        variants={animazione}
                        initial="nascosto"
                        whileInView="visibile"
                        viewport={{ once: true, margin: "-50px" }}
                        custom={i}
                    >
                        <div className="lista-inclusa__icona">
                            <Icona size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="lista-inclusa__titolo">{item.titolo}</h3>
                        <p className="lista-inclusa__testo">{item.testo}</p>
                    </motion.div>
                );
            })}
        </div>
    );
}

export default ListaInclusa;