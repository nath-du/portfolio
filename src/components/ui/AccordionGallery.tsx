import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { progetti } from "../../data/progettiInEvidenza";
import "./AccordionGallery.css";

function AccordionGallery() {
    const [attivo, setAttivo] = useState(progetti[0].id);
    const [mobileAperto, setMobileAperto] = useState<string | null>(null);

    const gestisciClick = (
        e: MouseEvent<HTMLAnchorElement>,
        progetto: (typeof progetti)[number],
    ) => {
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        if (!isMobile) return;

        if (mobileAperto !== progetto.id) {
            e.preventDefault();
            setMobileAperto(progetto.id);
        }
    };

    return (
        <section className="acc-gallery sezione">
            <div className="container">
                <h2 className="acc-gallery__titolo">Alcuni Progetti Online</h2>
                <p className="acc-gallery__sottotitolo">
                    Una selezione di lavori realizzati per attività locali,
                    professionisti o progetti personali.
                </p>
            </div>

            <div className="acc-gallery__wrapper container">
                {progetti.map((progetto) => {
                    const isAttivo =
                        attivo === progetto.id ||
                        (mobileAperto === progetto.id);

                    return (
                        <Link
                            key={progetto.id}
                            to={progetto.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`acc-item ${
                                isAttivo ? "acc-item--attivo" : ""
                            }`}
                            onMouseEnter={() => setAttivo(progetto.id)}
                            onClick={(e) => gestisciClick(e, progetto)}
                        >
                            <img
                                src={progetto.immagine}
                                alt={progetto.titolo}
                                className="acc-item__immagine"
                                loading="lazy"
                            />

                            <div className="acc-item__overlay">
                                <div className="acc-item__contenuto">
                                    <h3 className="acc-item__titolo">
                                        {progetto.titolo}
                                    </h3>
                                    <p className="acc-item__descrizione">
                                        {progetto.descrizione}
                                    </p>
                                    <span className="acc-item__link">
                                        Apri progetto →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    );
                })}

                <Link
                    to="/progetti"
                    className="acc-item acc-item--speciale"
                    onMouseEnter={() => setAttivo("tutti")}
                >
                    <div className="acc-item__speciale-contenuto">
                        <span className="acc-item__speciale-icona">+</span>
                        <span className="acc-item__speciale-testo">
                            Vedi tutti i progetti
                        </span>
                    </div>
                </Link>
            </div>
        </section>
    );
}

export default AccordionGallery;