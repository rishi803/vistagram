import { NextResponse, NextRequest } from 'next/server';
import Post from '@/lib/models/post';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = 10;
    const skip = (page - 1) * limit;
    const posts = await Post.find()
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    const total = await Post.countDocuments();
    const hasMore = skip + posts.length < total;
    return NextResponse.json({ posts, hasMore });
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    await connectDB();
    const { username, imageUrl, caption } = await req.json();
    if (!username || !imageUrl || !caption) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    const post = await Post.create({ username, userId, imageUrl, caption });
    return NextResponse.json(post);
  } catch (error) {
    console.error('Failed to create post:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}