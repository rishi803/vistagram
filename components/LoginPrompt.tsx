'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';

interface LoginPromptProps {
  children: React.ReactNode;
  action: string;
  onSuccess?: () => void;
}

export function LoginPrompt({ children, action, onSuccess }: LoginPromptProps) {
  const { token, login } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (endpoint: 'login' | 'register') => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await res.json();
      if (res.ok && data.token) {
        login(data.token, data.username || email);
        toast.success(data.message || `${endpoint === 'login' ? 'Login' : 'Registration'} successful!`);
        setOpen(false);
        setEmail('');
        setPassword('');
        onSuccess?.();
      } else {
        setError(data.error || 'Authentication failed');
        toast.error(data.error || 'Authentication failed');
      }
    } catch {
      const errorMessage = 'Something went wrong. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

 
  if (token) {
    return <>{children}</>;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-center">
            Login Required
          </DialogTitle>
          <p className="text-center text-muted-foreground text-sm">
            Please login to {action}
          </p>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            placeholder="Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11"
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11"
          />
          {error && <p className="text-destructive text-sm text-center">{error}</p>}
          <div className="flex space-x-2">
            <Button
              disabled={loading}
              onClick={() => handleAuth('login')}
              className="flex-1 h-11 bg-primary hover:bg-primary/90"
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
            <Button
              disabled={loading}
              onClick={() => handleAuth('register')}
              variant="outline"
              className="flex-1 h-11"
            >
              {loading ? 'Signing up...' : 'Sign Up'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
