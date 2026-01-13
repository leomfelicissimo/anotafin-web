// API Route: Get or Create Family for User
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  try {
    // Find family member entry for this user
    const familyMember = await prisma.familyMember.findFirst({
      where: { userId },
      select: { familyId: true },
    });

    if (familyMember) {
      return NextResponse.json({ familyId: familyMember.familyId });
    }

    return NextResponse.json({ familyId: null });
  } catch (error) {
    console.error("Error fetching family:", error);
    return NextResponse.json({ error: "Failed to fetch family" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    // Check if user already has a family
    const existingMember = await prisma.familyMember.findFirst({
      where: { userId },
      select: { familyId: true },
    });

    if (existingMember) {
      return NextResponse.json({ familyId: existingMember.familyId });
    }

    // Create new family and add user as member
    const family = await prisma.family.create({
      data: {
        members: {
          create: {
            userId,
          },
        },
      },
    });

    return NextResponse.json({ familyId: family.id });
  } catch (error) {
    console.error("Error creating family:", error);
    return NextResponse.json({ error: "Failed to create family" }, { status: 500 });
  }
}

