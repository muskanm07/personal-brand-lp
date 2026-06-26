import { Import } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AssessmentForm from "./components/LeadForm";
import RoadmapPreview from "./components/RoadmapPreview";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="bg-[#f6f8fc] min-h-screen">
      <Navbar/>
      <Hero />
    <Benefits/>
    <Footer/>
     
    </main>
  );
}

export default App;