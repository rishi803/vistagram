"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import toast from 'react-hot-toast';

export default function Navbar() {
  const { token, login, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (
    endpoint: "login" | "register",
    creds?: { username: string; password: string }
  ) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds ?? { username: email, password }),
      });

      const data = await res.json();
      if (res.ok && data.token) {
        login(data.token, data.username || email);
        toast.success(data.message || `${endpoint === 'login' ? 'Login' : 'Registration'} successful!`);
        setEmail('');
        setPassword('');
        setError(null);
      } else {
        const errorMessage = data.error || "Authentication failed";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "Something went wrong. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Vistagram
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          {!token ? (
            <>
              {/* Login */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-primary/20 hover:bg-primary/10 hover:border-primary/30">
                    Login
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-center">Welcome Back</DialogTitle>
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
                    <Button 
                      disabled={loading} 
                      onClick={() => handleAuth("login")}
                      className="w-full h-11 bg-primary hover:bg-primary/90"
                    >
                      {loading ? "Logging in..." : "Login"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Signup */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Sign Up
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-center">Join Vistagram</DialogTitle>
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
                    <Button
                      disabled={loading}
                      onClick={() => handleAuth("register")}
                      className="w-full h-11 bg-primary hover:bg-primary/90"
                    >
                      {loading ? "Creating Account..." : "Sign Up"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </>
          ) : (
            <Button 
              onClick={logout}
              variant="outline"
              className="border-primary/20 hover:bg-primary/10 hover:border-primary/30"
            >
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
