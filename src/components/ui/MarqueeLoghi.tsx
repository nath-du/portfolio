import "./MarqueeLoghi.css";

const loghi = [
    { nome: "La Torre", src: "/assets/latorre.png" },
    { nome: "Freddy's Bar", src: "/assets/freddysbar.png" },
    { nome: "Arena", src: "/assets/arenalogo.png" },
];

function MarqueeLoghi() {
    const listaDoppia = [...loghi, ...loghi];

    return (
        <section className="marquee-loghi">
            <div className="marquee-loghi__track">
                {listaDoppia.map((logo, index) => (
                    <div className="marquee-loghi__item" key={index}>
                        <img src={logo.src} alt={`Logo ${logo.nome}`} />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default MarqueeLoghi;