import connectDB from "@/app/dbconfig/dbconfig";
import User from "@/models/usermodel.js";
import { NextResponse, NextRequest } from "next/server";
import { verifyJWT } from "@/helpers/jwtauth";

export async function GET(request: NextRequest) {
  //  await connectDB();
  try {
    // Verify JWT and get user
    const user = await verifyJWT(request);

    const response = NextResponse.json({
      message: "Logout Successfully",
      success: true,
    });
    response.cookies.set("accessToken", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    response.cookies.set("refreshToken", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    await User.findByIdAndUpdate(
      user._id,
      { $set: { refreshToken: "" } },
      { new: true }
    );
    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 401 }
    );
  }
}
