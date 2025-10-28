"use client";

import { useState, useEffect, FormEvent } from "react";
import axios from "axios";
import { User } from "lucide-react";

const BackgroundAnimation = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
  </div>
);

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // ✅ Auto-load user details when page mounts
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const res = await axios.get("/api/user");
      setUser(res.data.user);
    } catch (err) {
      console.error("Error loading user:", err);
    }
  };

  const handleUpload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return alert("Select a file first!");

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.patch("/api/user", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Profile picture updated!");
      setUser(res.data.user);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Error uploading profile picture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white p-4 relative overflow-hidden">
      <BackgroundAnimation />

      <div className="z-10 bg-gray-900/90 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md border border-gray-800 transition-all duration-500 hover:shadow-cyan-500/30 text-center">
        <div className="flex flex-col items-center mb-8">
          <User className="w-10 h-10 text-cyan-500 mb-4 animate-pulse" />
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Your Profile
          </h1>
          <p className="text-gray-400 mt-2">Manage your account</p>
        </div>

        {user ? (
          <>
            {user.profilePic ? (
              <img
                src={user.profilePic}
                alt="Profile Picture"
                className="w-32 h-32 rounded-full mx-auto mb-6 border border-cyan-500/40 object-cover"
              />
            ) : (
              <div className="w-32 h-32 mx-auto mb-6 rounded-full border border-gray-700 flex items-center justify-center text-gray-500">
                No Picture
              </div>
            )}
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-gray-400 mb-4">{user.email}</p>
          </>
        ) : (
          <p className="text-gray-400 mb-4">Loading user...</p>
        )}

        <form
          onSubmit={handleUpload}
          className="mt-6 flex flex-col items-center space-y-4"
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-gray-400"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg transition duration-300 ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-500"
            }`}
          >
            {loading ? "Uploading..." : "Upload Picture"}
          </button>
        </form>

        <p className="mt-8 text-gray-400">
          <a
            href="/"
            className="text-cyan-500 hover:text-cyan-400 underline transition duration-200"
          >
            Logout
          </a>
        </p>
      </div>
    </div>
  );
}
