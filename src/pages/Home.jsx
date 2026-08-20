import Contact from "../components/home/Contact";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Stats from "../components/home/Stats";
import Courses from "../components/home/Courses";
import WhyChooseUs from "../components/home/WhyChooseUs";
import CertificateCTA from "../components/home/CertificateCTA";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero />
    
      {/* About Section */}
      <About />


{/* Stats Section */}

<Stats/>
{/* Courses Section */}
<Courses/>

{/* Why Choose Us Section */}
<WhyChooseUs />

{/* Certificate Verification CTA */}
<CertificateCTA />

{/* Contact Section */}
<Contact />
    </div>
  );
}

export default Home;