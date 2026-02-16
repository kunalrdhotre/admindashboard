'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  FiHome,
  FiUsers,
  FiCreditCard,
  FiCalendar,
  FiFileText,
  FiBell,
  FiMessageSquare,
  FiSettings,
  FiLogOut,
} from 'react-icons/fi';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: <FiHome /> },
    { name: 'Student Info', href: '/student-info', icon: <FiUsers /> },
    { name: 'Payment', href: '/payment', icon: <FiCreditCard /> },
    { name: 'Schedule', href: '/schedule', icon: <FiCalendar /> },
    { name: 'Offer Letter', href: '/offer-letter', icon: <FiFileText /> },
    { name: 'Notifications', href: '/notifications', icon: <FiBell /> },
    { name: 'Feedback', href: '/feedback', icon: <FiMessageSquare /> },
  ];

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("adminProfile");       // Clear profile
    localStorage.setItem("showLogoutPopup", "true"); // Set popup flag
    router.push("/login");                         // Redirect
  };

  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-blue-600 to-blue-500 text-white shadow-xl flex flex-col">
      
      {/* Logo */}
      <div className="p-6 text-center">
        <h1 className="text-3xl font-extrabold tracking-wide">Coding Savvy</h1>
        <p className="text-sm text-blue-100 mt-1">Admin Panel</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              hover:bg-white hover:text-blue-600 hover:shadow-md
              ${
                pathname === item.href
                  ? 'bg-white text-blue-600 font-semibold shadow-lg'
                  : ''
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-blue-400 space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition"
        >
          <FiSettings className="text-xl" />
          <span>Settings</span>
        </Link>

        {/* ✅ Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500 transition"
        >
          <FiLogOut className="text-xl" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
