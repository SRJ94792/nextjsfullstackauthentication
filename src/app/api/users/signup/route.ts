import connectDB from "@/app/dbconfig/dbconfig";
import User from "@/models/usermodel.js";
import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/helpers/mailer";
export async function POST(request: NextRequest) {
  await connectDB();
  try {
    console.log("error");
    const reqBody = await request.json();
    console.log("error");
    const { username, email, password } = reqBody;
    console.log(reqBody);
    const existedUser = await User.findOne({
      $or: [{ username }, { email }],
    });
    if (existedUser) {
      console.log("User already existed");

      return NextResponse.json(
        { error: { message: "User already exist" } },
        { status: 400 }
      );
    }
    const user = await User.create({
      email,
      password,
      username,
      isEmailVerified: false,
    });

    const { unHashedToken, hashedToken, tokenExpiry } =
      user.generateTemporaryToken();
    user.emailVerificationToken = hashedToken;
    user.emailVerificationExpiry = tokenExpiry;
    const saveduser = await user.save({ validateBeforeSave: false });
    console.log(saveduser);
    await sendEmail({
      email: user.email,
      username: user.username,
      url: `${request.nextUrl.origin}/verifyemail?token=${unHashedToken}`,
    });

    const createUser = await User.findById(user._id).select(
      "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );
    if (!createUser) {
      return NextResponse.json(
        { error: { message: "Something went wrong while registering a user" } },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        error: "Something went wrong while registering a user",
        success: true,
        saveduser,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    console.log(message);

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
