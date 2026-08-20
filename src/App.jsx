import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import CertificateVerification from "./pages/CertificateVerification";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/home/About";
import Courses from "./components/home/Courses";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/short-courses"
              element={<Courses />}
            />
            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/certificate-verification"
              element={<CertificateVerification />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;