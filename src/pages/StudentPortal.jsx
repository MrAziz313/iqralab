import PortalHeader from "../components/student/PortalHeader";
import StudentInfo from "../components/student/StudentInfo";
import CourseProgress from "../components/student/CourseProgress";
import CertificateStatus from "../components/student/CertificateStatus";

function StudentPortal() {
  return (
    <div className="min-h-screen bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <PortalHeader />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <StudentInfo />
          <CourseProgress />
        </div>

        <div className="mt-6">
          <CertificateStatus />
        </div>

      </div>
    </div>
  );
}

export default StudentPortal;