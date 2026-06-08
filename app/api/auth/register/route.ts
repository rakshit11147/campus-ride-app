import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const {
      name,
      mobile,
      password,
      role,
      vehicleNumber,
      vehicleModel,
      licenseNumber,
    } = await request.json();

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await prisma.user.create({
      data: {
        name,
        mobile,
        password: hashedPassword,
        role:
          role === "Driver"
            ? "DRIVER"
            : "PASSENGER",
      },
    });

    if (role === "Driver") {
      await prisma.driver.create({
        data: {
          userId: user.id,
          vehicleNumber,
          vehicleModel,
          licenseNumber,
          verificationStatus: "VERIFIED",
        },
      });
    }

    return NextResponse.json({
      success: true,
      userId: user.id,
      message: "Registration successful",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Registration failed",
      },
      {
        status: 500,
      }
    );
  }
}