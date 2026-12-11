import HeroSection from "../components/home/HeroSection";
import AboutSnapshot from "../components/home/AboutSnapshot";
import ServicesOverview from "../components/home/ServicesOverview";
import FeaturedProjects from "../components/home/FeaturedProjects";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ExecutionProcess from "../components/home/ExecutionProcess";

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutSnapshot />
            <ServicesOverview/>
            <FeaturedProjects/>
            <WhyChooseUs/>
            <ExecutionProcess/>
        </>
    );
};

export default Home;