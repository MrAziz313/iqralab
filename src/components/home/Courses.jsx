import CourseCard from "../CourseCard";
import { courses } from "../../data/courses";

function Courses() {
    return (
        <section className="bg-white py-20 sm:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    {/* Section Heading */}
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
        Our Courses
      </span>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Build Skills That Matter
      </h2>

      <p className="mt-5 leading-7 text-slate-600">
        Explore our computer courses designed to help students develop
        practical and professional digital skills.
      </p>
    </div>

    {/* Course Cards */}
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          title={course.title}
          description={course.description}
          level={course.level}
        />
      ))}
    </div>

  </div>
</section>
    );
}   
export default Courses;