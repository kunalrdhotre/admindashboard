"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";

// Courses
const courses = [
  "Generative AI Internship",
  "Full Stack Web Development",
  "AI + ML Bootcamp",
  "MERN Stack Internship",
  "Next.js & Tailwind Mastery",
  "Python for AI",
];

// Sample feedback data
const feedbackData = [
  { id: "REG001", student: "Alice Johnson", course: "Generative AI Internship", message: "Great content!", rating: 5, reviewed: false },
  { id: "REG002", student: "Bob Smith", course: "Full Stack Web Development", message: "Good pace.", rating: 4, reviewed: false },
  { id: "REG003", student: "Charlie Brown", course: "AI + ML Bootcamp", message: "Loved the AI projects!", rating: 5, reviewed: true },
  { id: "REG004", student: "David Lee", course: "MERN Stack Internship", message: "Need more exercises.", rating: 3, reviewed: false },
  { id: "REG005", student: "Emma Watson", course: "Next.js & Tailwind Mastery", message: "Instructor was excellent.", rating: 5, reviewed: true },
  { id: "REG006", student: "Frank Miller", course: "Python for AI", message: "Could include more AI theory.", rating: 4, reviewed: false },
  { id: "REG007", student: "Grace Hopper", course: "Generative AI Internship", message: "Very structured content.", rating: 5, reviewed: false },
  { id: "REG008", student: "Hannah Montana", course: "Full Stack Web Development", message: "Loved the hands-on exercises.", rating: 5, reviewed: true },
  { id: "REG009", student: "Ian McKellen", course: "AI + ML Bootcamp", message: "Could add more examples.", rating: 4, reviewed: false },
  { id: "REG010", student: "Jack Sparrow", course: "MERN Stack Internship", message: "Good intro to MERN.", rating: 4, reviewed: false },
  { id: "REG011", student: "Karen Gillan", course: "Next.js & Tailwind Mastery", message: "Excellent explanations.", rating: 5, reviewed: true },
  { id: "REG012", student: "Leo Messi", course: "Python for AI", message: "Loved the AI examples.", rating: 5, reviewed: false },
  { id: "REG013", student: "Mona Lisa", course: "Generative AI Internship", message: "Well structured.", rating: 4, reviewed: false },
  { id: "REG014", student: "Nina Dobrev", course: "Full Stack Web Development", message: "Loved coding challenges.", rating: 5, reviewed: true },
  { id: "REG015", student: "Oscar Wilde", course: "AI + ML Bootcamp", message: "Need more assignments.", rating: 3, reviewed: false },
  { id: "REG016", student: "Peter Parker", course: "MERN Stack Internship", message: "Great intro.", rating: 4, reviewed: true },
  { id: "REG017", student: "Quentin Tarantino", course: "Next.js & Tailwind Mastery", message: "Loved the style guides.", rating: 5, reviewed: false },
  { id: "REG018", student: "Rachel Green", course: "Python for AI", message: "Very engaging.", rating: 4, reviewed: true },
  { id: "REG019", student: "Steve Rogers", course: "Generative AI Internship", message: "Perfect pacing.", rating: 5, reviewed: false },
  { id: "REG020", student: "Tony Stark", course: "Full Stack Web Development", message: "Loved the projects.", rating: 5, reviewed: true },
];

export default function FeedbackPage() {
  const [selectedCourse, setSelectedCourse] = useState("Generative AI Internship");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState(feedbackData);

  // Filter feedback based on course & search
  const filteredFeedback = feedback.filter(
    (f) =>
      f.course === selectedCourse &&
      (f.student.toLowerCase().includes(search.toLowerCase()) ||
        f.id.toLowerCase().includes(search.toLowerCase()))
  );

  // Toggle reviewed status
  const toggleReviewed = (id) => {
    setFeedback((prev) =>
      prev.map((f) => (f.id === id ? { ...f, reviewed: !f.reviewed } : f))
    );
  };

  // Calculate progress
  const reviewedCount = filteredFeedback.filter((f) => f.reviewed).length;
  const progress = filteredFeedback.length ? Math.round((reviewedCount / filteredFeedback.length) * 100) : 0;

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Student Feedback</h1>

      {/* Top controls: Course selector + Progress bar */}
      <div className="bg-white rounded-xl shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <label className="font-semibold text-gray-700">Select Course:</label>
          <select
            className="border rounded-lg px-3 py-2 shadow focus:ring-2 focus:ring-blue-500 outline-none"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1 md:ml-6 w-full md:w-2/3 bg-gray-200 rounded-full h-5 overflow-hidden">
          <div
            className="bg-green-500 h-5 text-center text-white font-semibold transition-all duration-500"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex justify-end">
        <input
          type="text"
          placeholder="Search by Name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-1/3 shadow focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Feedback Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Reg ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Student</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Feedback</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Rating</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredFeedback.length > 0 ? (
              filteredFeedback.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2">{f.id}</td>
                  <td className="px-4 py-2">{f.student}</td>
                  <td className="px-4 py-2">{f.message}</td>
                  <td className="px-4 py-2 text-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < f.rating ? "text-yellow-400 inline" : "text-gray-300 inline"} />
                    ))}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        f.reviewed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {f.reviewed ? "Reviewed" : "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => toggleReviewed(f.id)}
                      className={`px-3 py-1 rounded-lg font-semibold transition ${
                        f.reviewed ? "bg-gray-300 text-gray-700 hover:bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {f.reviewed ? "Mark Reviewed" : "Mark Pending"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center px-4 py-6 text-gray-500">
                  No feedback found for this course.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
