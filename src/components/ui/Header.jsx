'use client';

import {
  FiBell,
  FiSearch,
  FiUser,
  FiSettings,
  FiLogOut,
} from 'react-icons/fi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear admin profile from localStorage
    localStorage.removeItem("adminProfile");

    // Set flag to show popup on login page
    localStorage.setItem("showLogoutPopup", "true");

    // Redirect to login page
    router.push('/login');
  };

  return (
    <header className="flex items-center justify-between bg-white shadow-md px-6 py-3">
      <div className="w-24"></div>

      <div className="flex-1 flex justify-center">
        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 w-full max-w-md">
          <FiSearch className="text-gray-400 mr-2 text-lg" />
          <input
            type="text"
            placeholder="Search..."
            className="outline-none w-full text-gray-700"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/settings" className="flex items-center gap-1 text-gray-600">
          <FiSettings className="text-xl" /> Settings
        </Link>

        <button className="relative p-2 rounded-full hover:bg-gray-100">
          <FiBell className="text-gray-600 text-2xl" />
        </button>

        <Link href="/profile" className="flex items-center gap-1 text-gray-600">
          <FiUser className="text-xl" /> Profile
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-red-500 hover:text-red-600 transition"
        >
          <FiLogOut className="text-xl" /> Logout
        </button>
      </div>
    </header>
  );
}
