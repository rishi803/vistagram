import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import Post from '@/lib/models/post';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { id } = await params;
    const post = await Post.findById(id);
    if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    const likedIndex = post.likedBy.indexOf(userId);
    if (likedIndex > -1) {
      post.likedBy.splice(likedIndex, 1);
      post.likes -= 1;
    } else {
      post.likedBy.push(userId);
      post.likes += 1;
    }
    await post.save();
    return NextResponse.json(post);
  } catch (error) {
    console.error('Failed to like post:', error);
    return NextResponse.json({ error: 'Failed to like post' }, { status: 500 });
  }
}