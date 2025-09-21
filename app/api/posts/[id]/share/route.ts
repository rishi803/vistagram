import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import Post from '@/lib/models/post';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = verifyToken(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    await connectDB();
    const { id } = await params;

    //  no separate fetch step; increment happens inside DB → all updates preserved (concurency).
    const post = await Post.findByIdAndUpdate(
        id,
        { $inc: { shares: 1 } },
        { new: true } // returns updated doc
      ); 

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({ shareLink: `/post/${id}`, post });
  } catch (error) {
    console.error('Failed to share post:', error);
    return NextResponse.json({ error: 'Failed to share post' }, { status: 500 });
  }
}