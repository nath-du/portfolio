import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BlurText from "../ui/BlurText";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            {}
            <div className="hero__video-wrapper">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="hero__video"
                >
                    <source src="/assets/background-vid.mp4" type="video/mp4" />
                </video>
                {}
                <div className="hero__overlay"></div>
            </div>

            <div className="container hero__contenuto">
                {}
                <BlurText 
                    testo="Siti web, automazioni e server per PMI." 
                    className="hero__titolo"
                    delayIniziale={0.2}
                />
                
                <motion.p 
                    className="hero__descrizione"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    Sviluppo web app, siti web e automazioni. Parto dal design, lo costruisco sulle tue esigenze e seguo il progetto fino allo sviluppo e alla gestione. Hai un'attività e vuoi farti conoscere online? Tu pensi all'attività, io alla visibilità.
                </motion.p>

                <motion.div 
                    className="hero__azioni"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <Link to="/contatti" className="btn btn--primario">
                        Parliamone
                    </Link>
                    <Link to="/progetti" className="btn btn--secondario">
                        <span>Guarda i progetti</span>
                        <div className="btn__icona">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                        </div>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;