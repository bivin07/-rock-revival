import Hero from "../components/Hero";
import FeaturedCollection from "../components/FeaturedCollection";
import Footer from "../components/Footer";
import RockRevivalHomepage from "../components/Video";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
    <Navbar/>
      <Hero />
      <FeaturedCollection />  
  <RockRevivalHomepage/>
      <Footer/>
    </>
  );
}
