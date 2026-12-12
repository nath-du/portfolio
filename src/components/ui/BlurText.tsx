import { motion, type Variants } from "framer-motion";
import "./BlurText.css";

interface PropsBlurText {
    testo: string;
    className?: string;
    delayIniziale?: number;
}

function BlurText({ testo, className = "", delayIniziale = 0 }: PropsBlurText) {
    const parole = testo.split(" ");

    const animazioneContenitore: Variants = {
        visibile: {
            transition: { staggerChildren: 0.1, delayChildren: delayIniziale },
        },
        nascosto: {},
    };

    const animazioneParola: Variants = {
        nascosto: { 
            filter: "blur(10px)", 
            opacity: 0, 
            y: -30 
        },
        visibile: { 
            filter: "blur(0px)", 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        },
    };

    return (
        <motion.h1
            className={`blur-text ${className}`}
            variants={animazioneContenitore}
            initial="nascosto"
            animate="visibile"
        >
            {parole.map((parola, index) => (
                <motion.span
                    key={index}
                    variants={animazioneParola}
                    className="blur-text__parola"
                >
                    {parola}&nbsp;
                </motion.span>
            ))}
        </motion.h1>
    );
}

export default BlurText;