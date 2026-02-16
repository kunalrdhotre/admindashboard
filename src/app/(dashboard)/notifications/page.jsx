"use client";

import { FiUsers, FiCalendar, FiFileText, FiAlertCircle } from "react-icons/fi";

export default function NotificationsPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Notifications Dashboard</h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 1. Upcoming Batches Schedule */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition flex flex-col justify-between border-l-4 border-blue-600">
          <div className="flex items-center gap-4 mb-4">
            <FiCalendar className="text-3xl text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Upcoming Batches</h2>
          </div>
          <div className="text-gray-600 text-sm space-y-2">
            <div><span className="font-semibold">Batch:</span> React Bootcamp</div>
            <div><span className="font-semibold">Start:</span> 01 Feb 2026, 10:00 AM</div>
            <div><span className="font-semibold">Instructor:</span> John Doe</div>
            <div><span className="font-semibold">Enrolled:</span> 24 students</div>
          </div>
          <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition shadow">
            View Details
          </button>
        </div>

        {/* 2. New Student Registrations */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition flex flex-col justify-between border-l-4 border-green-600">
          <div className="flex items-center gap-4 mb-4">
            <FiUsers className="text-3xl text-green-600" />
            <h2 className="text-lg font-semibold text-gray-800">New Student Registrations</h2>
          </div>
          <div className="text-gray-600 text-sm space-y-2">
            <div><span className="font-semibold">New today:</span> 5 students</div>
            <div><span className="font-semibold">Names:</span> Alice, Bob, Charlie...</div>
            <div><span className="font-semibold">Registration Date:</span> 28 Jan 2026</div>
          </div>
          <button className="mt-6 bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition shadow">
            Approve / View Profile
          </button>
        </div>

        {/* 3. Pending Assignments / Submissions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition flex flex-col justify-between border-l-4 border-yellow-500">
          <div className="flex items-center gap-4 mb-4">
            <FiFileText className="text-3xl text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-800">Pending Assignments</h2>
          </div>
          <div className="text-gray-600 text-sm space-y-2">
            <div><span className="font-semibold">Total Pending:</span> 12</div>
            <div><span className="font-semibold">Top Due Soon:</span> React Hooks, CSS Grid</div>
            <div><span className="font-semibold">Filter by:</span> Batch or Instructor</div>
          </div>
          <button className="mt-6 bg-yellow-500 text-white px-5 py-2 rounded-xl hover:bg-yellow-600 transition shadow">
            Review Assignments
          </button>
        </div>

        {/* 4. System Alerts / Notifications */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition flex flex-col justify-between border-l-4 border-red-600">
          <div className="flex items-center gap-4 mb-4">
            <FiAlertCircle className="text-3xl text-red-600" />
            <h2 className="text-lg font-semibold text-gray-800">System Alerts</h2>
          </div>
          <div className="text-gray-600 text-sm space-y-2">
            <div><span className="font-semibold">Unread notifications:</span> 3</div>
            <div><span className="font-semibold">Payment failures:</span> 1</div>
            <div><span className="font-semibold">Technical alerts:</span> Server downtime scheduled</div>
          </div>
          <button className="mt-6 bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700 transition shadow">
            View All Alerts
          </button>
        </div>

      </div>
    </div>
  );
}
