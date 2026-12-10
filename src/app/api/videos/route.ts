import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function GET() {

    const { userId } = await auth();

    try {
        const videos = await prisma.video.findMany(
            {
                orderBy: {
                    createdAt: "desc"
                }
            }
        )

        const formattedVideos = videos.map((video) => {
            const { userId: uploaderId, ...videoData } = video;
            
            if (!userId) {
                const { uploaderUsername, ...publicVideo } = videoData;
                return publicVideo;
            }

            return videoData;
        });

        return NextResponse.json(formattedVideos);

    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 });
    } 
}