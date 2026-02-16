"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Get stored profile from localStorage
    const stored = localStorage.getItem("adminProfile");
    if (stored) {
      const parsed = JSON.parse(stored);

      // If photo is empty, use the public Supabase URL
      if (!parsed.photo) {
        parsed.photo =
          "https://otnxcajemvfjxemvzjtx.supabase.co/storage/v1/object/public/sample/teacher-photo.jpg";
      }

      setProfile(parsed);
    }
  }, []);

  if (!profile) return <div className="p-8">Please login first.</div>;

  return (
    <div className="p-16 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-12 text-center">Admin Profile</h1>

      <div className="bg-white shadow-3xl rounded-3xl p-12 flex flex-col md:flex-row gap-12 items-center">
        {/* Profile Photo */}
        <div className="flex-shrink-0">
          <div className="w-80 h-80 bg-gray-100 overflow-hidden rounded-2xl">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={320}
              height={320}
              className="object-cover w-full h-full"
              unoptimized={true}
            />
          </div>
        </div>

        {/* Profile Details */}
        <div className="flex-1">
          <div className="mb-8">
            <h2 className="text-3xl font-bold">{profile.name}</h2>
            <p className="text-xl text-gray-600 mt-2">{profile.designation}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-lg">
            <p>
              <span className="font-semibold">Department:</span> {profile.department}
            </p>
            <p>
              <span className="font-semibold">Mobile:</span> {profile.mobile}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {profile.email}
            </p>
            <p>
              <span className="font-semibold">Experience:</span> {profile.experience}
            </p>
            <p className="sm:col-span-2">
              <span className="font-semibold">Other Info:</span> {profile.other_info}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
