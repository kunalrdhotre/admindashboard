'use client';

import Link from 'next/link';
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-inner p-6 mt-6 rounded-t-xl">
      <div className="flex flex-col md:flex-row justify-between gap-6 w-full max-w-full">
        {/* Left: Quote */}
        <div className="md:flex-1 text-sm italic">
          “Technology is best when it brings people together.” – <span className="font-semibold">Matt Mullenweg</span>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap justify-center md:flex-1 gap-4 md:gap-6">
          <Link href="/dashboard" className="hover:underline transition">Dashboard</Link>
          <Link href="/student-info" className="hover:underline transition">Students</Link>
          <Link href="/schedule" className="hover:underline transition">Schedule</Link>
          <Link href="/payment" className="hover:underline transition">Payments</Link>
          <Link href="/offer-letter" className="hover:underline transition">Offer Letters</Link>
        </div>

        {/* Right: Company Info + Social */}
        <div className="md:flex-1 space-y-1 text-sm md:text-right">
          <div className="font-semibold text-lg">Coding Savvy</div>
          <div>📞 +91 98765 43210</div>
          <div>✉️ info@codingsavvy.com</div>
          <div>🏢 123 Tech Park, Silicon City, India</div>

          <div className="flex gap-3 justify-start md:justify-end mt-2">
            <a href="#" className="hover:text-gray-200 transition"><FiFacebook size={18} /></a>
            <a href="#" className="hover:text-gray-200 transition"><FiTwitter size={18} /></a>
            <a href="#" className="hover:text-gray-200 transition"><FiLinkedin size={18} /></a>
            <a href="#" className="hover:text-gray-200 transition"><FiInstagram size={18} /></a>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-gray-200 text-xs mt-4 border-t border-white/30 pt-2">
        © {new Date().getFullYear()} Coding Savvy. All rights reserved.
      </div>
    </footer>
  );
}
