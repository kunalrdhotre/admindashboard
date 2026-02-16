'use client';

import { useState } from "react";
import { FiUser, FiSettings, FiBriefcase, FiClipboard, FiMail, FiBarChart, FiLock } from "react-icons/fi";

export default function InternshipSettingsDashboard() {
  const [activeSection, setActiveSection] = useState("general");

  return (
    <div className="min-h-screen flex dark:bg-gray-900 dark:text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 p-6 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Admin Settings</h2>
        <nav className="flex flex-col gap-3">
          <button onClick={() => setActiveSection("general")} className="flex items-center gap-2 hover:text-blue-600">
            <FiUser /> General
          </button>
          <button onClick={() => setActiveSection("programs")} className="flex items-center gap-2 hover:text-blue-600">
            <FiBriefcase /> Internship Programs
          </button>
          <button onClick={() => setActiveSection("applications")} className="flex items-center gap-2 hover:text-blue-600">
            <FiClipboard /> Applications
          </button>
          <button onClick={() => setActiveSection("onboarding")} className="flex items-center gap-2 hover:text-blue-600">
            <FiMail /> Onboarding
          </button>
          <button onClick={() => setActiveSection("tracking")} className="flex items-center gap-2 hover:text-blue-600">
            <FiBarChart /> Tracking
          </button>
          <button onClick={() => setActiveSection("security")} className="flex items-center gap-2 hover:text-blue-600">
            <FiLock /> Security & Backup
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        {activeSection === "general" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">General Admin Settings</h1>
            {/* Admin profile & organization */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
              <label className="flex flex-col">
                Name
                <input type="text" className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-gray-200" />
              </label>
              <label className="flex flex-col">
                Email
                <input type="email" className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-gray-200" />
              </label>
              <label className="flex flex-col">
                Organization
                <input type="text" className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-gray-200" />
              </label>
            </div>
          </section>
        )}

        {activeSection === "programs" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">Internship Programs</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              {/* Example: program table */}
              <p className="text-gray-600 dark:text-gray-300">Create, edit, or archive internship programs.</p>
            </div>
          </section>
        )}

        {activeSection === "applications" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">Applications</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-300">View and filter intern applications, assign reviewers, send notifications.</p>
            </div>
          </section>
        )}

        {activeSection === "onboarding" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">Onboarding</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-300">Manage onboarding docs, orientation schedule, and mentor assignments.</p>
            </div>
          </section>
        )}

        {activeSection === "tracking" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">Intern Tracking & Analytics</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-300">Monitor attendance, progress, performance, and generate reports.</p>
            </div>
          </section>
        )}

        {activeSection === "security" && (
          <section className="space-y-4">
            <h1 className="text-2xl font-bold">Security & Backup</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-300">Manage role permissions, backups, GDPR compliance.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
