function Contact() {
    return (
        <section className="bg-slate-50 py-20 sm:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    {/* Heading */}
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
        Contact Us
      </span>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Get in Touch With Us
      </h2>

      <p className="mt-5 leading-7 text-slate-600">
        Have a question about our courses or want to learn more about the
        institute? Feel free to contact us.
      </p>
    </div>

    {/* Contact Cards */}
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {/* Location */}
      <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M12 21s7-5.2 7-12a7 7 0 10-14 0c0 6.8 7 12 7 12z"
            />
            <circle
              cx="12"
              cy="9"
              r="2.5"
              strokeWidth="1.8"
            />
          </svg>
        </div>

        <h3 className="mt-5 font-bold text-slate-900">
          Visit Us
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Iqra school 335/w.b<br></br>
          Iqra school Hadier Town Tibba sultanPur.
        </p>
      </div>

      {/* Phone */}
      <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M3 5a2 2 0 012-2h2.3a2 2 0 011.9 1.4l1.1 3.3a2 2 0 01-.5 2.1l-1.5 1.5a16 16 0 006.4 6.4l1.5-1.5a2 2 0 012.1-.5l3.3 1.1A2 2 0 0123 18.7V21a2 2 0 01-2 2h-1C10.6 23 1 13.4 1 2V1a2 2 0 012-2z"
            />
          </svg>
        </div>

        <h3 className="mt-5 font-bold text-slate-900">
          Call Us
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          +92 307 4826305.
          +92 315 9130335.
        </p>
      </div>

      {/* Email */}
      <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M3 6.5A2.5 2.5 0 015.5 4h13A2.5 2.5 0 0121 6.5v11a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 17.5v-11z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M4 6l8 6 8-6"
            />
          </svg>
        </div>

        <h3 className="mt-5 font-bold text-slate-900">
          Email Us
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          iqracomputerskillcenter@gmail.com.
        </p>
      </div>

    </div>
  </div>
</section>
    );
}   
export default Contact;
