"use client";

import axios from "axios";
import Link from "next/link";
import React, { useState, useEffect } from "react";

export default function VerifyEmail() {
  const [token, setToken] = useState("");
  const [verfied, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyuser = async () => {
    try {
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(error);
      console.log(error.response.data);
    }
  };
  useEffect(() => {
    const urltoken = window.location.search.split("=")[1];
    setToken(urltoken || "");
  }, []);
  useEffect(() => {
    if (token.length > 0) {
      verifyuser();
    }
  }, [token]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl">Verify Email</h1>
      <h2 className="p-2 bg-orange-500 text-black ">
        {token ? `${token}` : "no token"}
      </h2>
      {verfied && (
        <div>
          <h2 className="text-2xl"> Email Verified</h2>
          <Link className="text-blue-500" href={"/login"}>
            Login
          </Link>
        </div>
      )}
      {error && (
        <div>
          <h2 className="text-2xl bg-red-400"> Error</h2>
        </div>
      )}
    </div>
  );
}
