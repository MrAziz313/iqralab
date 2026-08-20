function CertificateResult({ certificate, searched }) {
  if (!searched) {
    return null;
  }

  if (!certificate) {
    return (
      <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
            !
          </div>

          <div>
            <h3 className="font-bold text-red-800">
              Certificate Not Found
            </h3>

            <p className="mt-1 text-sm leading-6 text-red-700">
              We could not find a certificate matching the ID you entered.
              Please check the certificate ID and try again.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Download Certificate
  function handleDownload() {
    const link = document.createElement("a");

    link.href = certificate.certificateImage;
    link.download = `${certificate.id}-Certificate.jpg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-green-200 bg-green-50">

      {/* ================= Verification Header ================= */}
      <div className="border-b border-green-200 p-6">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm font-semibold text-green-600">
              Certificate Verified
            </p>

            <h3 className="mt-1 text-2xl font-bold text-slate-900">
              {certificate.studentName}
            </h3>
          </div>

          <span className="inline-flex w-fit items-center rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
            ✓ Verified
          </span>

        </div>
      </div>


      {/* ================= Certificate Information ================= */}
      <div className="bg-white p-6">

        <div className="grid gap-4 sm:grid-cols-3">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Certificate ID
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {certificate.id}
            </p>
          </div>


          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Course
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {certificate.course}
            </p>
          </div>


          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Issue Date
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {certificate.issueDate}
            </p>
          </div>

        </div>


        {/* ================= Certificate Image ================= */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <img
            src={certificate.certificateImage}
            alt={`Certificate of ${certificate.studentName}`}
            className="h-auto w-full object-contain"
          />
        </div>


        {/* ================= Download Button ================= */}
        <div className="mt-6 flex justify-center">

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
          >

            {/* Download Icon */}
            <svg
              className="mr-2 h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"
              />
            </svg>

            Download Certificate

          </button>

        </div>

      </div>

    </div>
  );
}

export default CertificateResult;