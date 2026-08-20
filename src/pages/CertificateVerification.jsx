import { useState } from "react";
import { certificates } from "../data/certificates";
import VerificationForm from "../components/certificate/VerificationForm";
import CertificateResult from "../components/certificate/CertificateResult";

function CertificateVerification() {
  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [searched, setSearched] = useState(false);

  function handleVerify() {
    const enteredId = certificateId.trim().toUpperCase();

    const foundCertificate = certificates.find(
      (item) => item.id.toUpperCase() === enteredId
    );

    setCertificate(foundCertificate || null);
    setSearched(true);
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
            Certificate Verification
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Verify Your Certificate
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            Enter the unique certificate ID printed on your certificate to
            verify its authenticity.
          </p>
        </div>

        {/* Verification Box */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <VerificationForm
            certificateId={certificateId}
            setCertificateId={setCertificateId}
            onVerify={handleVerify}
          />

          <CertificateResult
            certificate={certificate}
            searched={searched}
          />

        </div>

      </div>
    </main>
  );
}

export default CertificateVerification;
