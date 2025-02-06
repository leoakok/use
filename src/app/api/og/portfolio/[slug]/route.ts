import { getProjectBySlug } from "@/lib/data";
import { NextRequest } from "next/server";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(req: NextRequest, props: Props) {
  const params = await props.params;

  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return new Response("Not Found", { status: 404 });
  }

  const imageUrl =
    typeof project.coverImage === "string"
      ? project.coverImage
      : project.coverImage?.thumbnails?.full?.url || project.coverImage?.url;

  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    return new Response(blob, {
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error fetching image:", error);
    return new Response("Error fetching image", { status: 500 });
  }
}
