import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./AboutMe.css";

function AboutMe() {
    return (
        <section className="about-me sezione">
            <div className="container about-me__inner">
                
                {}
                <motion.div 
                    className="about-me__immagine-wrapper"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                >
                    {}
                    <div className="about-me__cornice"></div>
                    <img 
                        src="/assets/immagine-prt.png" 
                        className="about-me__immagine" 
                    />
                </motion.div>

                {}
                <motion.div 
                    className="about-me__testo-wrapper"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <span className="about-me__etichetta">mi presento...</span>
                    <h2 className="about-me__titolo">Ciao, Sono Nath!</h2>
                    
<p className="about-me__paragrafo">
    Uno sviluppatore Padovano, davanti al computer da quando avevo 11 anni. Mi occupo principalmente di siti web e automazioni per attività locali, professionisti e aziende, e nel frattempo studio cybersecurity, la disciplina in cui voglio specializzarmi.
</p>
<p className="about-me__paragrafo">
    Il mio lavoro parte dal conoscere l'attività, il titolare e la clientela, in modo da studiare chi sono i suoi clienti, cosa cercano e come il mio lavoro possa aiutare te e la tua clientela. Poi passo al design seguendo la brand identity della tua attività, i colori che utilizzi, le vibes che emana l'ambiente. Infine passo allo sviluppo, alla revisione, alla messa in sicurezza e solo infine metto online il tuo sito.
</p>


                    <Link to="/chi-sono" className="btn btn--primario about-me__btn">
                        Scopri di più
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}

export default AboutMe;