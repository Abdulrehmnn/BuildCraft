import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Contact } from "@/lib/models";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, projectDetails } = body || {};

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !projectDetails?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "First name, last name, email, and project details are required.",
        },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await connectDB();

    const contact = await Contact.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || null,
      projectDetails: projectDetails.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message received. We'll get back to you within 24 hours.",
        data: { id: contact._id },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/contact]", error);
    return NextResponse.json(
      { success: false, message: "Failed to save contact message" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("[api/contact]", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch contacts" },
      { status: 500 }
    );
  }
}
