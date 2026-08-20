function StudentInfo() {
  const student = {
    name: "Student Name",
    studentId: "ICS-001",
    course: "Web Development",
    status: "Active",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Student Information
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Personal Details
          </h2>
        </div>

        <div className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
          {student.status}
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Student Name
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {student.name}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Student ID
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {student.studentId}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Enrolled Course
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {student.course}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Enrollment Status
          </p>

          <p className="mt-1 font-semibold text-green-600">
            {student.status}
          </p>
        </div>

      </div>
    </div>
  );
}

export default StudentInfo;