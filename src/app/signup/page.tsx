"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

function Page() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setloading] = React.useState(false);
  const [buttondisabled, setbuttondisabled] = React.useState(false);
  const onSignup = async () => {
    try {
      setloading(true);
      const res = await axios.post("/api/users/signup", user);
      console.log("Signup success", res.data);
      router.push("/login");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Signup failed";
      console.log("Signup failed", message);
      toast.error(message);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setbuttondisabled(false);
    } else {
      setbuttondisabled(true);
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading ? "Processing" : "Signup"}</h1>
      <br />
      <label htmlFor="username">Username</label>
      <input
        type="text"
        id="username"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        value={user.username}
        placeholder="username"
        className="border p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
      />
      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        value={user.email}
        placeholder="email"
        className="border p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
      />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        value={user.password}
        placeholder="email"
        className="border p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
      />
      <button
        onClick={onSignup}
        className={`border border-gray-300 p-2 rounded-lg mb-4 focus:outline-none focus:border-gray-600 ${
          buttondisabled ? "bg-gray-600" : "bg-blue-500"
        }`}
      >
        Signup
      </button>
      <br />
      <Link href="/login" className="text-white underline">
        Already have an account? Login
      </Link>
    </div>
  );
}

export default Page;
