// API Route: Invitations CRUD
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch invitations (sent by family or received by email)
export async function GET(request: NextRequest) {
  const familyId = request.nextUrl.searchParams.get("familyId");
  const email = request.nextUrl.searchParams.get("email");

  try {
    if (familyId) {
      // Get invitations sent by this family
      const invitations = await prisma.invitation.findMany({
        where: { familyId },
        orderBy: { createdAt: "desc" },
      });
      return NextResponse.json({ invitations });
    }

    if (email) {
      // Get pending invitations for this email
      const invitations = await prisma.invitation.findMany({
        where: { email: email.toLowerCase(), status: "pending" },
        orderBy: { createdAt: "desc" },
      });
      return NextResponse.json({ invitations });
    }

    return NextResponse.json({ error: "familyId or email is required" }, { status: 400 });
  } catch (error) {
    console.error("Error fetching invitations:", error);
    return NextResponse.json({ error: "Failed to fetch invitations" }, { status: 500 });
  }
}

// POST: Create a new invitation
export async function POST(request: NextRequest) {
  try {
    const { familyId, email, userId } = await request.json();

    if (!familyId || !email) {
      return NextResponse.json(
        { error: "familyId and email are required" },
        { status: 400 }
      );
    }

    // Verify user belongs to this family
    if (userId) {
      const membership = await prisma.familyMember.findFirst({
        where: { userId, familyId },
      });

      if (!membership) {
        return NextResponse.json(
          { error: "User does not belong to this family" },
          { status: 403 }
        );
      }
    }

    // Check if invitation already exists
    const existingInvitation = await prisma.invitation.findFirst({
      where: { familyId, email: email.toLowerCase(), status: "pending" },
    });

    if (existingInvitation) {
      return NextResponse.json(
        { error: "Invitation already sent to this email" },
        { status: 400 }
      );
    }

    const invitation = await prisma.invitation.create({
      data: {
        familyId,
        email: email.toLowerCase(),
        status: "pending",
      },
    });

    return NextResponse.json({ invitation });
  } catch (error) {
    console.error("Error creating invitation:", error);
    return NextResponse.json({ error: "Failed to create invitation" }, { status: 500 });
  }
}

// PATCH: Accept an invitation
export async function PATCH(request: NextRequest) {
  try {
    const { invitationId, userId } = await request.json();

    if (!invitationId || !userId) {
      return NextResponse.json(
        { error: "invitationId and userId are required" },
        { status: 400 }
      );
    }

    // Find the invitation
    const invitation = await prisma.invitation.findUnique({
      where: { id: invitationId },
    });

    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    if (invitation.status !== "pending") {
      return NextResponse.json(
        { error: "Invitation is no longer pending" },
        { status: 400 }
      );
    }

    // Add user to the family
    await prisma.familyMember.upsert({
      where: {
        userId_familyId: {
          userId,
          familyId: invitation.familyId,
        },
      },
      update: {},
      create: {
        userId,
        familyId: invitation.familyId,
      },
    });

    // Update invitation status
    await prisma.invitation.update({
      where: { id: invitationId },
      data: { status: "accepted" },
    });

    return NextResponse.json({ success: true, familyId: invitation.familyId });
  } catch (error) {
    console.error("Error accepting invitation:", error);
    return NextResponse.json({ error: "Failed to accept invitation" }, { status: 500 });
  }
}

