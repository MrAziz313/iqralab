import { Link } from "react-router-dom";
import founderImage from "../../assets/images/aziz1.jfif";

function About() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ================= About Institute ================= */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              About Iqra Computer Skill Center
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Practical Digital Skills,
              <span className="block text-blue-600">
                Taught the Right Way
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Iqra Computer Skill Center delivers practical, career-oriented
              computer education in a supportive learning environment —
              from core computer fundamentals to modern web development
              and in-demand digital skills.
            </p>

            {/* Mission */}
            <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                To make quality, practical computer education accessible —
                helping students build real skills and confidence for a
                stronger digital future.
              </p>
            </div>

            {/* Button */}
            <div className="mt-8">
              <Link
                to="/short-courses"
                className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-700"
              >
                Explore Short Courses
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>

          {/* ================= Founder Profile ================= */}
          <div className="overflow-hidden rounded-2xl bg-slate-950 shadow-xl">

            {/* Image */}
            <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
              <img
                src={founderImage}
                alt="Hafiz Aziz ur Rehman - Founder & Director"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 pt-16">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Founder & Director
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  Hafiz Aziz ur Rehman
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">
                  Software Engineer
                </p>
              </div>
            </div>

            {/* Founder Message */}
            <div className="border-t border-white/10 p-6">
              <p className="text-sm leading-7 text-slate-300">
                "Our vision is to make computer education practical,
                accessible, and meaningful for every learner — helping
                students move confidently toward better educational and
                professional opportunities."
              </p>
            </div>

            {/* Professional Values */}
            <div className="grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-slate-950 p-4">
                <p className="text-sm font-semibold text-white">
                  Practical Learning
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Focus on real-world skills
                </p>
              </div>
              <div className="bg-slate-950 p-4">
                <p className="text-sm font-semibold text-white">
                  Career Focused
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Skills for future opportunities
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;