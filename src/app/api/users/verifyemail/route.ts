import connectDB from "@/app/dbconfig/dbconfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/usermodel";
import crypto from "crypto";
await connectDB();
export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { token: verificationToken } = reqBody;
    if (!verificationToken) {
      throw new Error("Email verification is missing");
    }
    const hashedToken = crypto
      .createHash("sha256")
      .update(verificationToken)
      .digest("hex");
    console.log(hashedToken, Date.now());

    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpiry: { $gt: Date.now() },
    });
    if (!user) {
      throw new Error("Token is Invalid or Expired");
    }
    user.emailVerificationExpiry = undefined;
    user.emailVerificationToken = undefined;
    user.isEmailVerified = true;
    await user.save({ validateBeforeSave: false });
    return NextResponse.json({ message: "Email verified", success: true });
    //   return res
    //     .status(200)
    //     .json(new ApiResponse(200, { isEmailVerified: true }, "Email is verified"));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
