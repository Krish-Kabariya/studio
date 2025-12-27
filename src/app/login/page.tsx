'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { GearGuardLogo } from "@/components/icons";
import React, { useState, useEffect } from "react";
import { useAuth, useUser, initiateEmailSignIn } from "@/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { FirebaseError } from "firebase/app";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);


  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await initiateEmailSignIn(auth, email, password);
      // Let the useEffect handle the redirect on user state change.
    } catch (error) {
      console.error(error);
      let title = "An unexpected error occurred.";
      let description = "Please try again later.";
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/invalid-credential':
            title = 'Login Failed';
            description = 'The email or password you entered is incorrect. Please try again.';
            break;
          case 'auth/user-not-found':
             title = 'Login Failed';
             description = 'No account found with this email address.';
             break;
          case 'auth/wrong-password':
             title = 'Login Failed';
             description = 'The password you entered is incorrect. Please try again.';
             break;
          default:
            title = 'Login Failed';
            description = error.message;
        }
      }
      toast({
        variant: "destructive",
        title: title,
        description: description,
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center">
          <Link href="/" className="flex items-center gap-2 mb-2">
            <GearGuardLogo className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">GearGuard</span>
          </Link>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSignIn}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">Sign in</Button>
            <div className="text-center text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="underline">
                Sign up
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
