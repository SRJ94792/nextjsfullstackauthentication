import connectDB from "@/app/dbconfig/dbconfig";
import User from "@/models/usermodel.js";
import { NextRequest, NextResponse } from "next/server";

const generateAccessAndRefreshTokens = async (userID) => {
  try {
    const user = await User.findById(userID);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong will generating AccessToken" },
      { status: 500 }
    );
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
      user._id
    );

    user.refreshToken = refreshToken;
    await user.save();

    const loggedinUser = await User.findById(user._id).select(
      "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );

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
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
