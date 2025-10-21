import { getDataFromToken } from "@/helpers/getDatafromtoken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/usermodel";
import connectDB from "@/app/dbconfig/dbconfig";

export async function GET(request: NextRequest) {
  await connectDB();
  try {
    const useid = await getDataFromToken(request);
    const user = await User.findById(useid).select(
      "-password -emailVerificationToken -emailVerificationExpiry"
    );
    if (!user || String(user.refreshToken) === "") {
      throw new Error("Invalid access Token");
    }
    return NextResponse.json({ message: "User found", data: user });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Bad Request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
