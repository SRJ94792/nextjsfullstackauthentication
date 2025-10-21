import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
  try {
    const token = request.cookies.get("accessToken")?.value || "";
    const decodeToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET as string
    ) as jwt.JwtPayload & { _id: string };
    return decodeToken._id;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Invalid token";
    throw new Error(message);
  }
};
