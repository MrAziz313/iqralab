import { Link } from "react-router-dom";

function CertificateCTA() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-blue-700 px-6 py-12 sm:px-10 sm:py-16 lg:px-16">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">

            <div className="max-w-2xl">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-200">
                Certificate Verification
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a Certificate? Verify It Online.
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-blue-100">
                Enter your unique certificate ID and verify your certificate
                through our online verification system.
              </p>
            </div>

            <div>
              <Link
                to="/certificate-verification"
                className="inline-flex w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition hover:bg-blue-50 sm:w-auto"
              >
                Verify Certificate
                <span className="ml-2 text-lg">→</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default CertificateCTA;