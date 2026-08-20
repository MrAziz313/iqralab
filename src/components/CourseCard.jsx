// function CourseCard({ title, description, level }) {
//   return (
//     <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      
//       {/* Icon */}
//       <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
//         <svg
//           className="h-6 w-6"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="1.8"
//             d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
//           />
//         </svg>
//       </div>

//       {/* Course Content */}
//       <h3 className="mt-5 text-xl font-bold text-slate-900">
//         {title}
//       </h3>

//       <p className="mt-3 text-sm leading-7 text-slate-600">
//         {description}
//       </p>

//       {/* Level */}
//       <div className="mt-5 border-t border-slate-100 pt-4">
//         <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
//           {level}
//         </span>
//       </div>
//     </div>
//   );
// }

// export default CourseCard;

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