"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

function page() {
  const router = useRouter();

  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const [loading, setloading] = React.useState(false);
  const [buttondisabled, setbuttondisabled] = React.useState(false);
  const onLogin = async () => {
    try {
      setloading(true);
      const response = await axios.post("api/users/login", user);
      toast.success("Login success");
      router.push("/profile");
    } catch (error: any) {
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setbuttondisabled(false);
    } else {
      setbuttondisabled(true);
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading ? "Processing" : "Login"}</h1>
      <br />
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
        onClick={onLogin}
        className={`border border-gray-300 p-2 rounded-lg mb-4 focus:outline-none focus:border-gray-600 ${
          buttondisabled ? "bg-gray-600" : "bg-blue-500"
        }`}
      >
        Login
      </button>
      <br />
      <Link href="/signup" className="text-white underline">
        Don't have an account? Signup
      </Link>
    </div>
  );
}

export default page;
