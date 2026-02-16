"use client";

import { useState, useEffect } from "react";

// Topics for each course
const courses = {
  "Generative AI Internship": [
    "Introduction to AI",
    "Machine Learning Basics",
    "Generative Models",
    "NLP Basics",
    "GANs Overview",
    "Project: Text Generation",
    "AI Ethics",
    "Advanced AI Techniques",
    "Reinforcement Learning",
    "AI Deployment",
  ],
  "Full Stack Web Development": [
    "HTML Basics",
    "HTML Intermediate",
    "HTML Advanced",
    "CSS Basics",
    "CSS Intermediate",
    "CSS Advanced",
    "JavaScript Basics",
    "JS Intermediate",
    "React Basics",
    "React Advanced",
  ],
  "AI + ML Bootcamp": [
    "Python Basics",
    "Python for ML",
    "Data Preprocessing",
    "ML Algorithms",
    "Model Evaluation",
    "Feature Engineering",
    "Project: Predictive Model",
    "Advanced ML Techniques",
    "Model Deployment",
    "ML Ethics",
  ],
  "MERN Stack Internship": [
    "MongoDB Basics",
    "Express Basics",
    "Node.js Basics",
    "React Basics",
    "React Intermediate",
    "Full Stack Integration",
    "REST API Design",
    "Authentication & Security",
    "Project: MERN App",
    "Deployment & Testing",
  ],
  "Next.js & Tailwind Mastery": [
    "Next.js Basics",
    "Routing & Pages",
    "Server Side Rendering",
    "API Routes",
    "Tailwind CSS Basics",
    "Tailwind Components",
    "State Management",
    "Forms & Validation",
    "Project: Next.js App",
    "Deployment & Optimization",
  ],
  "Python for AI": [
    "Python Basics",
    "Data Structures",
    "NumPy & Pandas",
    "Data Visualization",
    "Python for ML",
    "Scikit-learn Basics",
    "ML Models",
    "Deep Learning Intro",
    "Project: AI Model",
    "Model Evaluation & Deployment",
  ],
};

// Generate schedule (skip Sundays)
const generateSchedule = (topics) => {
  const schedule = [];
  let count = 0;
  let currentDate = new Date();

  while (count < topics.length) {
    if (currentDate.getDay() !== 0) {
      schedule.push({
        id: count + 1,
        date: currentDate.toLocaleDateString("en-CA"),
        day: currentDate.toLocaleDateString("en-US", { weekday: "long" }),
        topic: topics[count],
        completed: false,
      });
      count++;
    }
    currentDate.setDate(currentDate.getDate() + 1);
  }
  return schedule;
};

export default function SchedulePage() {
  const courseList = Object.keys(courses);
  const [selectedCourse, setSelectedCourse] = useState(courseList[0]);
  const [schedule, setSchedule] = useState([]);

  // Load schedule from localStorage OR generate new
  useEffect(() => {
    const saved = localStorage.getItem(`schedule_${selectedCourse}`);
    if (saved) {
      setSchedule(JSON.parse(saved));
    } else {
      const fresh = generateSchedule(courses[selectedCourse]);
      setSchedule(fresh);
      localStorage.setItem(`schedule_${selectedCourse}`, JSON.stringify(fresh));
    }
  }, [selectedCourse]);

  // Toggle completion and save
  const toggleStatus = (id) => {
    const updated = schedule.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setSchedule(updated);
    localStorage.setItem(`schedule_${selectedCourse}`, JSON.stringify(updated));
  };

  // Progress
  const completedCount = schedule.filter((i) => i.completed).length;
  const progress = schedule.length
    ? Math.round((completedCount / schedule.length) * 100)
    : 0;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Class Schedule</h1>

      {/* Course Selector */}
      <div className="mb-6 flex justify-center gap-3">
        <label className="font-semibold">Select Course:</label>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="border px-3 py-2 rounded-lg shadow focus:ring-2 focus:ring-blue-500"
        >
          {courseList.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 max-w-3xl mx-auto">
        <div className="bg-gray-200 h-4 rounded-full">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-sm mt-1">{progress}% Completed</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto max-w-6xl mx-auto">
        <table className="min-w-full bg-white border rounded-lg shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Day</th>
              <th className="border px-4 py-2">Topic</th>
              <th className="border px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2 text-center">{item.date}</td>
                <td className="border px-4 py-2 text-center">{item.day}</td>
                <td className="border px-4 py-2 text-center">{item.topic}</td>
                <td className="border px-4 py-2 text-center">
                  <button
                    onClick={() => toggleStatus(item.id)}
                    className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                      item.completed
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {item.completed ? "Completed" : "Pending"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
