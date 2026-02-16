"use client";

import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { FiFileText, FiUser, FiBook, FiCalendar } from "react-icons/fi";
import CustomOfferLetter from "@/components/ui/CustomOfferLetter";


// Courses
const courses = [
  "Generative AI Internship",
  "Full Stack Web Development",
  "AI + ML Bootcamp",
  "MERN Stack Internship",
  "Next.js & Tailwind Mastery",
  "Python for AI",
];

export default function AdminPage() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [date, setDate] = useState("");

  const isFormValid = name.trim() && course && date;

  return (
    <div className="min-h-full p-10 bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center">
      {/* Card */}
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center gap-3">
            <FiFileText className="text-3xl" />
            <div>
              <h1 className="text-2xl font-semibold">
                Offer Letter Generator
              </h1>
              <p className="text-sm text-blue-100">
                Generate professional offer letters instantly
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          
          {/* Candidate Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Candidate Name
            </label>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="e.g. John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                text-gray-800 placeholder-gray-400 transition"
              />
            </div>
          </div>

          {/* Course Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course / Program
            </label>
            <div className="relative">
              <FiBook className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                text-gray-800 transition appearance-none bg-white"
              >
                <option value="">Select a course</option>
                {courses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Joining Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Joining Date
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                text-gray-800 transition"
              />
            </div>
          </div>

          {/* Info */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
            ✔ Candidate name, course, and joining date will appear in the offer letter  
            <br />
            ✔ PDF will be generated instantly
          </div>

          {/* Action */}
          {isFormValid ? (
            <PDFDownloadLink
              document={
                <CustomOfferLetter
                  candidateName={name}
                  course={course}
                  joiningDate={date}
                />
              }
              fileName={`${name}_OfferLetter.pdf`}
              className="block w-full"
            >
              {({ loading }) => (
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-white shadow-md transition
                    ${
                      loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                >
                  {loading ? "Generating PDF..." : "Download Offer Letter"}
                </button>
              )}
            </PDFDownloadLink>
          ) : (
            <button
              disabled
              className="w-full py-3 rounded-xl font-semibold text-gray-400 bg-gray-100 cursor-not-allowed"
            >
              Fill all details to continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
