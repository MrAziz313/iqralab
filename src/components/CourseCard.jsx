import {
  Code2,
  Server,
  Megaphone,
  Monitor,
} from "lucide-react";

const courseIcons = {
  "Frontend Web Development": Code2,
  "Backend Development": Server,
  "Social Media Marketing": Megaphone,
  "Computer Basics": Monitor,
};

function CourseCard({ title, description, level }) {
  const Icon = courseIcons[title] || Code2;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
        <Icon
          size={25}
          strokeWidth={1.8}
        />
      </div>

      {/* Course Content */}
      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {description}
      </p>

      {/* Level */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {level}
        </span>
      </div>

    </div>
  );
}

export default CourseCard;