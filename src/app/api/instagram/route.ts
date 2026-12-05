import { NextResponse } from "next/server";
import { getInstagramPosts } from "@/lib/instagram";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await getInstagramPosts();
    return NextResponse.json(
      { username: "maajankiwebtech", posts },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=300, s-maxage=900",
        },
      }
    );
  } catch {
    return NextResponse.json({ username: "maajankiwebtech", posts: [] }, { status: 200 });
  }
}
