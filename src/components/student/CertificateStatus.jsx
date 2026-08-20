import { Link } from "react-router-dom";

function CertificateStatus() {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="text-sm font-semibold text-blue-600">
            Certificate
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Verify Your Certificate
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Use your unique certificate ID to verify your certificate through
            our online verification system.
          </p>
        </div>

        <Link
          to="/certificate-verification"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Verify Certificate
          <span className="ml-2">→</span>
        </Link>

      </div>
    </div>
  );
}

export default CertificateStatus;