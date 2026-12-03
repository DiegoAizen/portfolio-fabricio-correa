import { NextRequest, NextResponse } from "next/server";
import { getAllSkills, getSkillsByCategory } from "@/lib/firebase/firestore";

export async function GET(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_ADMIN_EMAIL) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const category = request.nextUrl.searchParams.get("category");
    const skills = category ? await getSkillsByCategory(category) : await getAllSkills();
    return NextResponse.json(skills, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" },
    });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return NextResponse.json({ error: "Error al obtener habilidades" }, { status: 500 });
  }
}
