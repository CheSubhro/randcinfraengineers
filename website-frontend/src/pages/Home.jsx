import HeroSection from "../components/home/HeroSection";
import AboutSnapshot from "../components/home/AboutSnapshot";
import ServicesOverview from "../components/home/ServicesOverview";
import FeaturedProjects from "../components/home/FeaturedProjects";

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutSnapshot />
            <ServicesOverview/>
            <FeaturedProjects/>
        </>
    );
};

export default Home;