import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function GET(request: NextRequest) {
  try {
    const token =
      request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(
      token,
      "7777777"
    ) as {
      userId: string;
    };

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.userId,
      },
      include: {
        driver: true,
      },
    });

    return NextResponse.json(user);
  } catch {
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token =
      request.cookies.get("token")?.value;

    const { name } = await request.json();

    const decoded = jwt.verify(
      token!,
      "7777777"
    ) as {
      userId: string;
    };

    const user = await prisma.user.update({
      where: {
        id: decoded.userId,
      },
      data: {
        name,
      },
    });

    return NextResponse.json(user);
  } catch {
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}