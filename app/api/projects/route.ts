import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/lib/models";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const category = req.nextUrl.searchParams.get("category");
    const filter: Record<string, unknown> = {};

    if (category && category.toLowerCase() !== "all") {
      filter.category = new RegExp(`^${category}$`, "i");
    }

    const projects = await Project.find(filter).sort({ createdAt: -1 }).lean();
    const data = projects.map((p) => ({
      id: p.slug,
      title: p.title,
      category: p.category,
      location: p.location,
      area: p.area,
      year: p.year,
      img: p.img,
      description: p.description,
      featured: p.featured,
    }));

    return NextResponse.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("[api/projects]", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}
