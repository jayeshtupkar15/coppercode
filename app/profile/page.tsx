"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Camera, LogOut } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) router.push("/");
    else setUser(JSON.parse(stored));
  }, [router]);

  const handleUpload = async (e: any) => {
    e.preventDefault();
    if (!file || !user) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", user.email);

    const res = await fetch("/api/user", {
      method: "PATCH",
      body: formData,
    });

    const updated = await res.json();
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-blue-100 via-white to-purple-100 p-4">
      {user && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl border border-blue-100 p-8 rounded-2xl shadow-2xl flex flex-col items-center w-full max-w-md"
        >
          {/* Profile Picture with Camera Overlay */}
          <div className="relative group mb-6">
            <motion.img
              src={user.profilePic || "/default.png"}
              alt="Profile Picture"
              width={140}
              height={140}
              className="rounded-full border-4 border-blue-300 shadow-md object-cover"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
            />
            <label
              htmlFor="file-upload"
              className="absolute inset-0 flex items-center justify-center rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Camera className="text-white w-6 h-6" />
            </label>
            <input
              id="file-upload"
              type="file"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>

          {/* User Info */}
          <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-gray-500 text-sm mb-6">{user.email}</p>

          {/* Upload Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleUpload}
            disabled={!file}
            className={`w-full py-2.5 rounded-xl font-medium text-white transition-colors ${
              file ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {file ? "Upload Picture" : "Select a File to Upload"}
          </motion.button>

          {/* Logout Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500 mt-8 hover:text-red-700 font-medium transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
