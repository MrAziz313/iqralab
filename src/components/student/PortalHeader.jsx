function PortalHeader() {
  return (
    <div className="rounded-2xl bg-slate-950 p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="text-sm font-semibold text-blue-400">
            Student Portal
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Welcome, Student
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Access your course information and certificate details from one
            place.
          </p>
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
          ST
        </div>

      </div>
    </div>
  );
}

export default PortalHeader;