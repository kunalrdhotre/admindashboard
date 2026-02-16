"use client";

import { useEffect, useState } from "react";
import { getPayments, updatePaymentStatus } from "./actions/paymentActions";

// Courses list
const courseList = [
  "All Courses",
  "Generative AI Internship",
  "Full Stack Web Development",
  "AI + ML Bootcamp",
  "MERN Stack Internship",
  "Next.js & Tailwind Mastery",
  "Python for AI",
];

export default function StudentPaymentPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All Courses");

  // Fetch data on mount
  useEffect(() => {
    async function fetchPayments() {
      try {
        const data = await getPayments();
        setPayments(data);
      } catch (err) {
        console.error("Failed to fetch payments:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPayments();
  }, []);

  // Handle Mark Paid / Completed
  const handleMarkPaid = async (id) => {
    try {
      const newStatus = await updatePaymentStatus(id);
      setPayments((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      console.error("Failed to update payment:", err);
    }
  };

  // Filter payments by search & course
  const filteredPayments = payments.filter(
    (p) =>
      (selectedCourse === "All Courses" || p.course === selectedCourse) &&
      (p.id.toLowerCase().includes(searchId.toLowerCase()) ||
        p.name.toLowerCase().includes(searchId.toLowerCase()))
  );

  // Calculate progress
  const totalAmount = filteredPayments.reduce((acc, s) => acc + s.amount, 0);
  const paidAmount = filteredPayments
    .filter((s) => s.status === "Paid")
    .reduce((acc, s) => acc + s.amount, 0);
  const halfPaidAmount = filteredPayments
    .filter((s) => s.status === "Half Paid")
    .reduce((acc, s) => acc + s.amount / 2, 0);
  const collected = paidAmount + halfPaidAmount;
  const progress = totalAmount ? Math.round((collected / totalAmount) * 100) : 0;

  if (loading) return <div>Loading payments...</div>;

  return (
    <div className="w-full max-w-7xl p-8 mx-auto space-y-6">
      <h1 className="text-3xl font-extrabold mb-4 text-gray-800">Student Payments</h1>

      {/* Search, Filter & Progress */}
      <div className="bg-white rounded-xl shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search by Name or Registration ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="border rounded-lg px-3 py-2 shadow-sm flex-1 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          />
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="border rounded-lg px-3 py-2 shadow-sm w-full md:w-64 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          >
            {courseList.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        {/* Progress bar */}
        <div className="flex-1 md:ml-6 w-full md:w-2/3 bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-green-500 h-4 text-center text-white font-semibold text-sm transition-all duration-500"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          <thead className="bg-indigo-600 text-white text-base">
            <tr>
              {["Name & Reg ID", "Mobile", "Email", "College", "Status", "Due Date", "Amount", "Course", "Action"].map(
                (head) => (
                  <th
                    key={head}
                    className="px-3 py-2 text-left font-semibold uppercase tracking-wider whitespace-nowrap"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white">
            {filteredPayments.length > 0 ? (
              filteredPayments.map((p, idx) => (
                <tr
                  key={p.id}
                  className={`${idx % 2 === 0 ? "bg-gray-50" : ""} hover:bg-gray-100 transition`}
                >
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-medium">{p.name}</span>
                      <span className="text-gray-500 text-xs">{p.id}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.mobile}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.email}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.college}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full font-semibold text-xs ${
                        p.status === "Paid"
                          ? "bg-green-100 text-green-800"
                          : p.status === "Half Paid"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.due_date}</td>
                  <td className="px-3 py-2 whitespace-nowrap">₹{p.amount}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.course}</td>
                  <td className="px-3 py-2 whitespace-nowrap text-center">
                    <button
                      onClick={() => handleMarkPaid(p.id)}
                      disabled={p.status === "Paid"}
                      className={`px-3 py-1 rounded-lg text-sm transition ${
                        p.status === "Paid"
                          ? "bg-green-600 text-white cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {p.status === "Paid" ? "Completed" : "Mark Paid"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="px-3 py-4 text-center text-gray-500">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
