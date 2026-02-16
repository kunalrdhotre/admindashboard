import Link from "next/link";
import { Users, Briefcase, BookOpen, IndianRupee } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 p-4 md:p-8">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-2xl p-8 shadow-md">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          Admin Dashboard
        </h1>
        <p className="text-sm md:text-base max-w-3xl">
          Manage internships, online courses, and student progress efficiently. Track students,
          schedules, payments, and offer letters for programs like{" "}
          <span className="font-semibold underline decoration-white/70">
            Generative AI, Full Stack Development, and Modern Web Technologies
          </span>
          .
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          {/* Use Link for routing */}
          <Link href="/student-info">
            <button className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-lg shadow hover:bg-gray-100 transition">
              View Students
            </button>
          </Link>
          <Link href="/schedule">
            <button className="bg-white/20 text-white font-semibold px-5 py-2 rounded-lg hover:bg-white/30 transition">
              Schedule
            </button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value="1,240"
          icon={<Users />}
          bgColor="bg-blue-100"
          iconColor="bg-blue-500 text-white"
        />
        <StatCard
          title="Active Internships"
          value="86"
          icon={<Briefcase />}
          bgColor="bg-green-100"
          iconColor="bg-green-500 text-white"
        />
        <StatCard
          title="Online Courses"
          value="12"
          icon={<BookOpen />}
          bgColor="bg-purple-100"
          iconColor="bg-purple-500 text-white"
        />
        <StatCard
          title="Pending Payments"
          value="₹48,500"
          icon={<IndianRupee />}
          bgColor="bg-red-100"
          iconColor="bg-red-500 text-white"
        />
      </section>

      {/* Programs Section */}
      <section className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Programs You Manage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Generative AI Internship",
            "Full Stack Web Development",
            "AI + ML Bootcamp",
            "MERN Stack Internship",
            "Next.js & Tailwind Mastery",
            "Python for AI",
          ].map((program) => (
            <div
              key={program}
              className="p-5 rounded-xl bg-white shadow-md hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="font-semibold text-gray-800 text-lg mb-1">{program}</h3>
              <p className="text-gray-600 text-sm mb-3">
                Manage students, mentors, schedules, and certification.
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                View Details →
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* Stat Card */
function StatCard({ title, value, icon, bgColor, iconColor }) {
  return (
    <div className={`flex items-center gap-4 p-5 rounded-xl ${bgColor} shadow-md`}>
      <div className={`p-3 rounded-lg ${iconColor}`}>{icon}</div>
      <div>
        <p className="text-xs text-gray-700">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
