import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import "./Contatti.css";

const animazioneContainer: Variants = {
    nascosto: {},
    visibile: {
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const animazioneElemento: Variants = {
    nascosto: { opacity: 0, y: 30 },
    visibile: { 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.6, ease: "easeOut" } 
    },
};

function Contatti() {
    const [form, setForm] = useState({ nome: "", email: "", messaggio: "" });
    const [inviato, setInviato] = useState(false);
    const [errore, setErrore] = useState("");

    async function gestisciInvio(e: React.FormEvent) {
        e.preventDefault();
        setErrore("");


        console.log("Form da inviare:", form);
        setInviato(true);
    }

    return (
        <div className="contatti-pagina">
            {}
            <header className="contatti-hero">
                <div className="contatti-hero__sfondo">
                    <div className="contatti-hero__aurora contatti-hero__aurora--1"></div>
                    <div className="contatti-hero__aurora contatti-hero__aurora--2"></div>
                    <div className="contatti-hero__aurora contatti-hero__aurora--3"></div>
                </div>

                <div className="container contatti-hero__inner">
                    <motion.span 
                        className="contatti-hero__etichetta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        Contatti
                    </motion.span>
                    <motion.h1 
                        className="contatti-hero__titolo"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Hai un progetto in mente? Scrivimi.
                    </motion.h1>
                    <motion.p 
                        className="contatti-hero__descrizione"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Rispondo entro 24 ore con una proposta concreta su tempi e costi.
                    </motion.p>
                </div>
            </header>

            {}
            <section className="contatti-sezione sezione">
                <div className="container contatti-grid">
                    
                    {}
                    <motion.div 
                        className="contatti-form-wrapper"
                        variants={animazioneContainer}
                        initial="nascosto"
                        whileInView="visibile"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <motion.h2 
                            className="contatti-form__titolo"
                            variants={animazioneElemento}
                        >
                            Parliamone
                        </motion.h2>

                        {inviato ? (
                            <motion.div 
                                className="contatti-form__successo"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                            >
                                <h3>Messaggio inviato ✓</h3>
                                <p>Grazie! Ti risponderò entro 24 ore.</p>
                            </motion.div>
                        ) : (
                            <form className="contatti-form" onSubmit={gestisciInvio}>
                                <motion.div 
                                    className="contatti-form__gruppo"
                                    variants={animazioneElemento}
                                >
                                    <label htmlFor="nome">Nome</label>
                                    <input
                                        id="nome"
                                        type="text"
                                        required
                                        value={form.nome}
                                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                                        placeholder="Il tuo nome"
                                    />
                                </motion.div>

                                <motion.div 
                                    className="contatti-form__gruppo"
                                    variants={animazioneElemento}
                                >
                                    <label htmlFor="email">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        placeholder="tua@email.com"
                                    />
                                </motion.div>

                                <motion.div 
                                    className="contatti-form__gruppo"
                                    variants={animazioneElemento}
                                >
                                    <label htmlFor="messaggio">Messaggio</label>
                                    <textarea
                                        id="messaggio"
                                        rows={6}
                                        required
                                        value={form.messaggio}
                                        onChange={(e) => setForm({ ...form, messaggio: e.target.value })}
                                        placeholder="Raccontami il tuo progetto..."
                                    />
                                </motion.div>

                                {errore && (
                                    <motion.p 
                                        className="contatti-form__errore"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        {errore}
                                    </motion.p>
                                )}

                                <motion.button 
                                    type="submit" 
                                    className="btn btn--primario contatti-form__bottone"
                                    variants={animazioneElemento}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Invia messaggio
                                </motion.button>
                            </form>
                        )}
                    </motion.div>

                    {}
                    <motion.div 
                        className="contatti-info"
                        variants={animazioneContainer}
                        initial="nascosto"
                        whileInView="visibile"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <motion.h2 
                            className="contatti-info__titolo"
                            variants={animazioneElemento}
                        >
                            Oppure contattami direttamente
                        </motion.h2>

                        <motion.a 
                            href="mailto:nathdev10@outlook.com"
                            className="contatti-info__item"
                            variants={animazioneElemento}
                        >
                            <div className="contatti-info__icona">
                                <Mail size={20} strokeWidth={1.8} />
                            </div>
                            <div>
                                <span className="contatti-info__label">Email</span>
                                <span className="contatti-info__valore">nathdev10@outlook.com</span>
                            </div>
                        </motion.a>

                        <motion.a 
                            href="tel:+393209367311"
                            className="contatti-info__item"
                            variants={animazioneElemento}
                        >
                            <div className="contatti-info__icona">
                                <Phone size={20} strokeWidth={1.8} />
                            </div>
                            <div>
                                <span className="contatti-info__label">Telefono / WhatsApp</span>
                                <span className="contatti-info__valore">+39 320 936 7311</span>
                            </div>
                        </motion.a>

                        <motion.div 
                            className="contatti-info__item contatti-info__item--statico"
                            variants={animazioneElemento}
                        >
                            <div className="contatti-info__icona">
                                <MapPin size={20} strokeWidth={1.8} />
                            </div>
                            <div>
                                <span className="contatti-info__label">Dove sono</span>
                                <span className="contatti-info__valore">Padova, Veneto</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default Contatti;