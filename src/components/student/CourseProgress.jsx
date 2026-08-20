function CourseProgress() {
  const progress = 65;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Course Progress
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Web Development
          </h2>
        </div>

        <span className="text-2xl font-bold text-blue-600">
          {progress}%
        </span>
      </div>

      <div className="mt-6">
        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>Course Progress</span>
          <span>{progress}% Completed</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="text-lg font-bold text-slate-900">12</p>
          <p className="mt-1 text-xs text-slate-500">Modules</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="text-lg font-bold text-slate-900">8</p>
          <p className="mt-1 text-xs text-slate-500">Completed</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="text-lg font-bold text-slate-900">4</p>
          <p className="mt-1 text-xs text-slate-500">Remaining</p>
        </div>
      </div>
    </div>
  );
}

export default CourseProgress;