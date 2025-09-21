'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/lib/auth-context';
import { LoginPrompt } from './LoginPrompt';
import Webcam from 'react-webcam';
import LoadingSpinner from './loading-spinner';
import toast from 'react-hot-toast';
import Image from 'next/image';

export default function UploadForm() {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const webcamRef = useRef<Webcam>(null);
  const { token, username } = useAuth();

  const capture = () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) setImage(imageSrc);
  };

  const recapture = () => {
    setImage(null);
    setCaption('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      toast.error('Please capture an image before uploading.');
      return;
    }
    if (!caption.trim()) {
      toast.error('Please add a caption before uploading.');
      return;
    }
    if (!token) {
      toast.error('Please log in to upload.');
      return;
    }

    setLoading(true);
    try {
      const blob = await fetch(image).then(res => res.blob());
      const formData = new FormData();
      formData.append('image', blob, 'poi.jpg');
      formData.append('caption', caption);
      formData.append('username', username || 'anonymous');

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      
      if (!res.ok) {
        throw new Error('Upload failed');
      }
      
      await res.json();
      toast.success('Post uploaded successfully!');
      setOpen(false);
      setImage(null);
      setCaption('');
      
      // Auto refresh the page to load latest data
      window.location.reload();
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-6 px-4 max-w-2xl">
      <div className="flex justify-center">
        <LoginPrompt action="share your moments">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Share Your Moment
              </Button>
            </DialogTrigger>
          <DialogContent className="sm:max-w-lg bg-card/95 backdrop-blur-sm border-0 shadow-2xl">
            <DialogHeader className="text-center pb-4">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Share Your Story
              </DialogTitle>
              <p className="text-muted-foreground text-sm">Capture a moment and share it with the world</p>
            </DialogHeader>

            <div className="space-y-6">
              {!image ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg"></div>
                  <Webcam
                    audio={false}
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    className="w-full h-80 object-cover rounded-lg border-2 border-primary/20 relative z-10"
                  />
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <Image
                    src={image}
                    alt="Preview"
                    width={800}
                    height={320}
                    className="w-full h-80 object-cover rounded-lg border-2 border-primary/20"
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      onClick={recapture}
                      variant="outline"
                      className="bg-white/90 hover:bg-white text-foreground border-0"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Retake
                    </Button>
                  </div>
                </div>
              )}

              {image && (
                <div className="space-y-3">
                  <Input
                    placeholder="What's happening? Share your thoughts..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="h-12 text-base border-primary/20 focus:border-primary focus:ring-primary/20"
                  />
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>{caption.length}/280 characters</span>
                    <span className="text-primary">✨</span>
                  </div>
                </div>
              )}

              <div className="flex flex-col space-y-3">
                {!image ? (
                  <Button
                    onClick={capture}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-full"
                    disabled={loading}
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Capture Photo
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-full"
                    disabled={loading || !caption.trim()}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <LoadingSpinner />
                        <span>Sharing...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <span>Share Post</span>
                      </div>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
        </LoginPrompt>
      </div>
    </div>
  );
}
