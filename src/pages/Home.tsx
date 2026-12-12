import Hero from "../components/layout/Hero";
import MarqueeLoghi from "../components/ui/MarqueeLoghi";
import ServiceCards from "../components/ui/ServiceCards";
import AboutMe from "../components/ui/AboutMe";
import AccordionGallery from "../components/ui/AccordionGallery";
import CtaBanner from "../components/ui/CtaBanner";

function Home() {
    return (
        <div className="home">
            <Hero />
            <MarqueeLoghi />
            <ServiceCards />
            <AboutMe />
            <AccordionGallery />
            <CtaBanner />
        </div>
    );
}

export default Home;