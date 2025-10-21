import connectDB from "@/app/dbconfig/dbconfig";
import User from "@/models/usermodel.js";
import { NextRequest, NextResponse } from "next/server";

const generateAccessAndRefreshTokens = async (userID: string) => {
  try {
    const user = await User.findById(userID);
    const accessToken: string = user.generateAccessToken();
    const refreshToken: string = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch {
    throw new Error("Something went wrong while generating AccessToken");
  }
};

export async function POST(request: NextRequest) {
  await connectDB();
  try {
    const reqBody = await request.json();
    const { email, password, username } = reqBody;
    console.log(reqBody);

    if (!username && !email) {
      return NextResponse.json(
        { error: "Username or email is required" },
        { status: 400 }
      );
    }
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: "User does not exist" },
        { status: 400 }
      );
    }

    const isPasswordValid = await user.isPasswordCorrect(password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 400 }
      );
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id as string
    );

    user.refreshToken = refreshToken;
    await user.save();

    const response = NextResponse.json({
      message: "Login successfully",
      success: true,
    });
    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
    });
    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
    });
    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
