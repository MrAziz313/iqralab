function VerificationForm({
  certificateId,
  setCertificateId,
  onVerify,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onVerify();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <label
        htmlFor="certificateId"
        className="block text-sm font-semibold text-slate-700"
      >
        Certificate ID
      </label>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="certificateId"
          type="text"
          value={certificateId}
          onChange={(event) => setCertificateId(event.target.value)}
          placeholder="Enter your Certificate ID"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />

        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Verify Certificate
        </button>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Enter the unique ID printed on your certificate.
      </p>
    </form>
  );
}

export default VerificationForm;