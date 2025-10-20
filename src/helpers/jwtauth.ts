// lib/auth.ts - Reusable auth utility
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/app/dbconfig/dbconfig";
import User from "@/models/usermodel.js";
export interface AuthRequest extends NextRequest {
  user?: any;
}

export async function verifyJWT(request: NextRequest) {
  // Get token from cookies or Authorization header
  const token =
    request.cookies.get("accessToken")?.value ||
    request.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    throw new Error("Unauthorized Request");
  }

  try {
    // Verify JWT token
    const decodedToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET!
    ) as { _id: string };

    // Connect to database
    await connectDB();

    // Fetch user from database
    const user = await User.findById(decodedToken._id).select(
      "-password -emailVerificationToken -emailVerificationExpiry"
    );

    if (!user || !user.refreshToken) {
      throw new Error("Invalid access Token");
    }
    return user;
  } catch (error) {
    throw new Error("Invalid access Token");
  }
}
