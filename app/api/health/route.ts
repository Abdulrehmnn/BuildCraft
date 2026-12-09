import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    return NextResponse.json({
      success: true,
      message: "BuildCraft API is running",
      database: states[mongoose.connection.readyState] || "unknown",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Health check failed",
      },
      { status: 500 }
    );
  }
}
