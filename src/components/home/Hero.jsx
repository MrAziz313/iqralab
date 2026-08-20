import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import image1 from "../../assets/images/institute.jfif"
import image2 from "../../assets/images/girls lab.jfif"
import image3 from "../../assets/images/boys lab.jfif"
import logo from "../../../public/logo/logo.jpeg"

// Apni images yahan add karein (public folder ya import se)
const heroImages = [
  image1,
  image2,
  image3
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // har 5 second baad slide change hogi

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Background Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        {/* Dark overlay so text readable rahe */}
        <div className="absolute inset-0 bg-slate-950/70" />
      </div>

      {/* Background decoration */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        
        {/* Left Content */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            Professional Computer Education
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Empowering Skills,
            <span className="block text-blue-400">
              Building Futures.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Welcome to Iqra Computer Skill Center. Learn practical computer
            skills, develop your professional abilities, and prepare yourself
            for a better future.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/short-courses"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Short Courses
            </Link>

            <Link
              to="/certificate-verification"
              className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Verify Certificate
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-800 pt-6">
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-sm text-slate-400">Practical Learning</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Professional</p>
              <p className="text-sm text-slate-400">Skill Development</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Verified</p>
              <p className="text-sm text-slate-400">Certificates</p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hidden lg:flex lg:justify-end">
          <div className="relative w-full max-w-lg">
            
            {/* Main Card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-sm font-medium text-blue-300">
                    IQRA Computer
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-white">
                    Skill Center
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl">
                   <img
                                src={logo}
                                className="img-fluid rounded"
                                alt=""
                              />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Learn</p>
                  <p className="mt-1 font-semibold text-white">
                    Modern Computer Skills
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Develop</p>
                  <p className="mt-1 font-semibold text-white">
                    Professional Expertise
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Achieve</p>
                  <p className="mt-1 font-semibold text-white">
                    Your Career Goals
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-8 hidden rounded-2xl border border-white/10 bg-white p-5 shadow-xl sm:block">
              <p className="text-xs font-medium text-slate-500">
                Certificate
              </p>
              <p className="mt-1 font-bold text-slate-900">
                Easily Verifiable
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
                  ✓
                </span>
                Verified
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel dots indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? "w-6 bg-blue-500" : "w-2 bg-white/40"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;