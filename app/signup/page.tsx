"use client";

import { useState, FormEvent } from "react";
import axios from "axios";
import { UserPlus } from "lucide-react";

const BackgroundAnimation = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
  </div>
);

export default function SignupPage() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/api/signup", { name, email, password });
      if (res.status === 200) {
        alert("Signup successful!");
        window.location.href = "/profile";
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || "Signup failed");
      } else {
        setError("Unexpected error occurred");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white p-4 relative overflow-hidden">
      <BackgroundAnimation />

      <div className="z-10 bg-gray-900/90 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md border border-gray-800 transition-all duration-500 hover:shadow-cyan-500/30">
        <div className="flex flex-col items-center mb-10">
          <UserPlus className="w-10 h-10 text-cyan-500 mb-4 animate-pulse" />
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Create an Account
          </h1>
          <p className="text-gray-400 mt-2">Join the developer console</p>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col space-y-6">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200 shadow-inner outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200 shadow-inner outline-none"
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200 shadow-inner outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 mt-4 text-lg font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition duration-300 transform hover:scale-[1.01] shadow-lg shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 active:bg-cyan-700"
          >
            Create Account
          </button>
        </form>

        {error && (
          <p className="text-red-500 text-sm mt-4 text-center border border-red-500/50 bg-red-900/30 p-2 rounded-md">
            {error}
          </p>
        )}

        <p className="mt-8 text-center text-gray-400">
          Already have an account?{" "}
          <a
            href="/"
            className="font-medium text-cyan-500 hover:text-cyan-400 transition duration-200 hover:underline"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}
