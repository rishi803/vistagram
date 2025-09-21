import { NextResponse, NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import Post from '@/lib/models/post';
import { verifyToken } from '@/lib/auth';
import { cloudinary } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const formData = await req.formData();
    const file = formData.get('image') as File | null;
    const caption = formData.get('caption') as string | null;
    const username = formData.get('username') as string | null;

    if (!file || !caption || !username) {
      return NextResponse.json({ error: 'Missing image, caption, or username' }, { status: 400 });
    }

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Wrap Cloudinary upload in a Promise
    const image = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'vistagram' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(buffer);
    });

    const post = await Post.create({
      username,
      imageUrl: (image as { secure_url: string }).secure_url, 
      caption,
      userId, 
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error('Failed to upload post:', error);
    return NextResponse.json({ error: 'Failed to upload post' }, { status: 500 });
  }
}
