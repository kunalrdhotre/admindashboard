"use client";

import { createContext, useContext, useState } from "react";

// Create context
const StudentContext = createContext();

// Provider component
export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: "REG001", name: "Alice Johnson", mobile: "123-456-7890", email: "alice@example.com", college: "Harvard University", status: "Paid", dueDate: "2026-02-15", course: "Generative AI Internship", amount: 5000 },
    { id: "REG002", name: "Bob Smith", mobile: "987-654-3210", email: "bob@example.com", college: "Stanford University", status: "Half Paid", dueDate: "2026-02-20", course: "Full Stack Web Development", amount: 2500 },
  ]);

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      {children}
    </StudentContext.Provider>
  );
};

// Hook to use context
export const useStudents = () => useContext(StudentContext);
