"use client";

import { useState } from "react";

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

export default function StudentInfoClient({ initialStudents }) {
  const [students, setStudents] = useState(initialStudents || []);
  const [searchId, setSearchId] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All Courses");
  const [showForm, setShowForm] = useState(false);
  const [editStudentId, setEditStudentId] = useState(null);

  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    mobile: "",
    email: "",
    college: "",
    status: "Not Paid",
    due_date: "",
    course: courseList[1],
    amount: 0,
  });

  // Filter students
  const filteredStudents = students.filter(
    (s) =>
      (selectedCourse === "All Courses" || s.course === selectedCourse) &&
      (s.id.toLowerCase().includes(searchId.toLowerCase()) ||
        s.name.toLowerCase().includes(searchId.toLowerCase()))
  );

  // Add student
  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/students/add", {
        method: "POST",
        body: JSON.stringify(newStudent),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add student");

      setStudents([newStudent, ...students]);
      setShowForm(false);
      setNewStudent({
        id: "",
        name: "",
        mobile: "",
        email: "",
        college: "",
        status: "Not Paid",
        due_date: "",
        course: courseList[1],
        amount: 0,
      });
    } catch (err) {
      alert(err.message);
    }
  };

  // Update student
  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/students/update", {
        method: "POST",
        body: JSON.stringify(newStudent),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");

      setStudents(
        students.map((s) => (s.id === editStudentId ? newStudent : s))
      );
      setEditStudentId(null);
      setShowForm(false);
      setNewStudent({
        id: "",
        name: "",
        mobile: "",
        email: "",
        college: "",
        status: "Not Paid",
        due_date: "",
        course: courseList[1],
        amount: 0,
      });
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete student
  const handleDeleteStudent = async (id) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch("/api/students/delete", {
        method: "POST",
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");

      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // Open Edit
  const handleEditClick = (student) => {
    setEditStudentId(student.id);
    setNewStudent({ ...student });
    setShowForm(true);
  };

  return (
    <div className="w-full max-w-7xl p-8 mx-auto space-y-6">
      <h1 className="text-3xl font-extrabold text-gray-800">
        Student Information
      </h1>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by Name or ID..."
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="border rounded-lg px-3 py-2 flex-1 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          {courseList.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Add / Edit Student Button */}
      <button
        onClick={() => {
          if (editStudentId) setEditStudentId(null);
          setShowForm(!showForm);
        }}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        {showForm ? "Cancel" : editStudentId ? "Edit Student" : "Add Student"}
      </button>

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={editStudentId ? handleUpdateStudent : handleAddStudent}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded-xl shadow mt-4"
        >
          {["id", "name", "mobile", "email", "college", "due_date", "amount"].map(
            (f) => (
              <input
                key={f}
                type={
                  f === "amount"
                    ? "number"
                    : f === "email"
                    ? "email"
                    : f === "due_date"
                    ? "date"
                    : "text"
                }
                placeholder={f.toUpperCase()}
                value={newStudent[f]}
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    [f]: f === "amount" ? Number(e.target.value) : e.target.value,
                  })
                }
                required={["id", "name"].includes(f)}
                className="border p-2 rounded-lg"
                disabled={editStudentId && f === "id"}
              />
            )
          )}

          <select
            value={newStudent.status}
            onChange={(e) =>
              setNewStudent({ ...newStudent, status: e.target.value })
            }
            className="border p-2 rounded-lg"
          >
            {["Paid", "Half Paid", "Not Paid"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select
            value={newStudent.course}
            onChange={(e) =>
              setNewStudent({ ...newStudent, course: e.target.value })
            }
            className="border p-2 rounded-lg"
          >
            {courseList.slice(1).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <button
            type="submit"
            className={`${
              editStudentId ? "bg-yellow-600 hover:bg-yellow-700" : "bg-green-600 hover:bg-green-700"
            } text-white px-4 py-2 rounded-lg col-span-full transition`}
          >
            {editStudentId ? "Update Student" : "Add Student"}
          </button>
        </form>
      )}

      {/* Students Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow mt-6">
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          <thead className="bg-indigo-600 text-white text-base">
            <tr>
              {[
                "Name & Reg ID",
                "Mobile",
                "Email",
                "College",
                "Status",
                "Due Date",
                "Amount",
                "Course",
                "Action",
              ].map((head) => (
                <th
                  key={head}
                  className="px-3 py-2 text-left font-semibold uppercase tracking-wider"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((s, idx) => (
                <tr
                  key={s.id}
                  className={`${idx % 2 === 0 ? "bg-gray-50" : ""} hover:bg-gray-100`}
                >
                  <td className="px-3 py-2">
                    <div className="flex flex-col">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-xs text-gray-500">{s.id}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">{s.mobile}</td>
                  <td className="px-3 py-2">{s.email}</td>
                  <td className="px-3 py-2">{s.college}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`px-2 py-1 rounded-full font-semibold text-xs ${
                        s.status === "Paid"
                          ? "bg-green-100 text-green-800"
                          : s.status === "Half Paid"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">{s.due_date}</td>
                  <td className="px-3 py-2">₹{s.amount}</td>
                  <td className="px-3 py-2">{s.course}</td>
                  <td className="px-3 py-2 text-center flex gap-2 justify-center">
                    <button
                      onClick={() => handleEditClick(s)}
                      className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteStudent(s.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="text-center py-4 text-gray-500">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
