'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/lib/auth-context';
import { LoginPrompt } from './LoginPrompt';
import { TimelineSkeleton, PostSkeleton } from './PostSkeleton';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface Post {
  _id: string;
  username: string;
  userId: string;
  imageUrl: string;
  caption: string;
  timestamp: string;
  likes: number;
  shares: number;
  likedBy: string[];
}

export default function Timeline() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [likingPosts, setLikingPosts] = useState<Set<string>>(new Set());

  const { token, userId } = useAuth();

  const loadingRef = useRef(loading);
  const observer = useRef<IntersectionObserver | null>(null);
  const isInitialLoad = useRef(true);
  const lastFetchTime = useRef<number>(0);

 
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  // Fetch posts function with debouncing
  const fetchPosts = useCallback(async (pageToFetch: number) => {
    if (loadingRef.current || !hasMore) return;
    
    // Prevent rapid successive calls
    const now = Date.now();
    if (now - lastFetchTime.current < 1000) {
      return;
    }
    lastFetchTime.current = now;
    
    setLoading(true);

  
    const minDelay = new Promise(resolve => setTimeout(resolve, 1000));

    try {
      // 1. Prepare the fetch request (but don't await it yet)
      const fetchPromise = fetch(`/api/posts?page=${pageToFetch}`, {
        headers: { Authorization: `Bearer ${token || ''}` },
      });
      
      // 2. Wait for BOTH the fetch and the 1-second delay to complete
      const [res] = await Promise.all([fetchPromise, minDelay]);

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();

      // Ensure no duplicate posts
      setPosts(prevPosts => {
        const existingIds = new Set(prevPosts.map(p => p._id));
        const uniquePosts = data.posts.filter((post: Post) => !existingIds.has(post._id));
        return [...prevPosts, ...uniquePosts];
      });

      setHasMore(data.hasMore);

      if (data.posts.length > 0) setPage(prev => prev + 1);

      // After first successful fetch, mark initial load complete
      if (isInitialLoad.current) isInitialLoad.current = false;

    } catch (err) {
      console.error('Fetch posts failed:', err);
      toast.error('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [token, hasMore]);


  useEffect(() => {
    if (isInitialLoad.current) fetchPosts(1);
  }, [fetchPosts]);

  
  const lastPostRef = useCallback((node: HTMLDivElement | null) => {
    if (observer.current) observer.current.disconnect();

    if (node) {
      observer.current = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
            fetchPosts(page);
          }
        },
        { threshold: 0.1, rootMargin: '100px' } // Reduced threshold and added margin
      );
      observer.current.observe(node);
    }
  }, [fetchPosts, hasMore, page]);


  const handleLike = async (postId: string) => {
    if (!token) {
      toast.error('Please login to like posts');
      return;
    }


    setLikingPosts(prev => new Set(prev).add(postId));


    setPosts(prevPosts =>
      prevPosts.map(p =>
        p._id === postId
          ? {
              ...p,
              likes: p.likedBy.includes(userId || '') ? p.likes - 1 : p.likes + 1,
              likedBy: p.likedBy.includes(userId || '') ? p.likedBy.filter(u => u !== userId) : [...p.likedBy, userId || ''],
            }
          : p
      )
    );

    try {
      const res = await fetch(`/api/posts/${postId}/like`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (!res.ok) {
        throw new Error('Like failed');
      }
      
      const updatedPost = await res.json();
      setPosts(prevPosts => prevPosts.map(p => p._id === postId ? updatedPost : p));
    } catch (err) {
      console.error('Like failed:', err);
      toast.error('Failed to like post. Please try again.');
  
      setPosts(prevPosts =>
        prevPosts.map(p =>
          p._id === postId
            ? {
                ...p,
                likes: p.likedBy.includes(userId || '') ? p.likes + 1 : p.likes - 1,
                likedBy: p.likedBy.includes(userId || '') ? [...p.likedBy, userId || ''] : p.likedBy.filter(u => u !== userId),
              }
            : p
        )
      );
    } finally {
 
      setTimeout(() => {
        setLikingPosts(prev => {
          const newSet = new Set(prev);
          newSet.delete(postId);
          return newSet;
        });
      }, 600); 
    }
  };


  const handleShare = async (postId: string) => {
    if (!token) {
      toast.error('Please login to share posts');
      return;
    }
    
    try {
      const res = await fetch(`/api/posts/${postId}/share`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (!res.ok) {
        throw new Error('Share failed');
      }
      
      const data = await res.json();
      await navigator.clipboard.writeText(data.shareLink);
      toast.success('Share link copied to clipboard!');
      setPosts(prevPosts => prevPosts.map(p => (p._id === postId ? data.post : p)));
    } catch (err) {
      console.error('Share failed:', err);
      toast.error('Failed to share post. Please try again.');
    }
  };

  return (
    <div className="container mx-auto py-6 px-4 max-w-2xl">
      {posts.length > 0 ? (
        posts.map((post, index) => (
          <Card
            key={post._id}
            className="mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm"
            ref={index === posts.length - 1 ? lastPostRef : null}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold text-primary flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                  {post.username.charAt(0).toUpperCase()}
                </div>
                {post.username}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src={post.imageUrl || 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'}
                  alt={post.caption}
                  width={800}
                  height={320}
                  className="w-full h-80 object-cover transition-transform duration-300 hover:scale-105"
                  priority={index < 3} 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // Prevent infinite retry loops
                    if (!target.src.includes('fallback')) {
                      target.src = 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop&auto=format&q=80';
                      target.className = target.className + ' opacity-75';
                    }
                  }}
                  onLoad={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.className = target.className.replace(' opacity-75', '');
                  }}
                />
              </div>
              <p className="text-foreground text-base leading-relaxed mb-3">{post.caption}</p>
              <p className="text-sm text-muted-foreground mb-4">{new Date(post.timestamp).toLocaleDateString()}</p>
              <div className="flex space-x-3">
                <LoginPrompt action="like posts">
                  <Button
                    variant="ghost"
                    onClick={() => handleLike(post._id)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-all duration-200"
                  >
                    <Heart 
                      className={`w-5 h-5 transition-all duration-300 ${
                        post.likedBy.includes(userId || '') 
                          ? 'fill-red-500 text-red-500' 
                          : 'hover:text-red-400 hover:scale-105'
                      } ${
                        likingPosts.has(post._id) 
                          ? 'scale-110 animate-bounce' 
                          : ''
                      }`} 
                    />
                    <span className="font-medium">{post.likes}</span>
                  </Button>
                </LoginPrompt>
                
                <LoginPrompt action="share posts">
                  <Button
                    onClick={() => handleShare(post._id)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                    <span className="font-medium">{post.shares}</span>
                  </Button>
                </LoginPrompt>
              </div>
            </CardContent>
          </Card>
        ))
      ) : isInitialLoad.current || loading ? (
        <TimelineSkeleton />
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-muted-foreground text-lg">No posts available</p>
          <p className="text-muted-foreground text-sm mt-1">Be the first to share something amazing!</p>
        </div>
      )}

      {loading && posts.length > 0 && (
        <div className="flex justify-center py-4">
          <PostSkeleton />
        </div>
      )}
      {!hasMore && posts.length > 0 && (
        <div className="text-center py-6">
          <p className="text-muted-foreground">You&apos;ve reached the end! 🎉</p>
        </div>
      )}
    </div>
  );
}
