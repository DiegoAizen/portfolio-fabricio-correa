import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, getFeaturedProjects } from "@/lib/firebase/firestore";

export async function GET(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_ADMIN_EMAIL) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const featured = request.nextUrl.searchParams.get("featured");
    const projects = featured === "true" ? await getFeaturedProjects() : await getAllProjects();
    return NextResponse.json(projects, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" },
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Error al obtener proyectos" }, { status: 500 });
  }
}
