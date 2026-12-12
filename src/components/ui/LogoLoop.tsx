import "./LogoLoop.css";

const loghi = [
    { nome: "La Torre", src: "/assets/latorre.png" },
    { nome: "Freddy's Bar", src: "/assets/freddysbar.png" },
    { nome: "Arena", src: "/assets/arenalogo.png" },
];

function LogoLoop() {
    const listaDoppia = [...loghi, ...loghi];

    return (
        <section className="logo-loop">
            <div className="logo-loop__track">
                {listaDoppia.map((logo, index) => (
                    <div className="logo-loop__item" key={index}>
                        <img src={logo.src} alt={`Logo ${logo.nome}`} />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default LogoLoop;