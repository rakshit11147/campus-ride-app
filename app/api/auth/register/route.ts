import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  console.log("Register Request:", body);

  return NextResponse.json({
    success: true,
    message: "Registration endpoint working",
  });
}