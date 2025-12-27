'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { GearGuardLogo } from "@/components/icons";
import React, { useState, useEffect } from "react";
import { useAuth, useUser, initiateEmailSignUp } from "@/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { FirebaseError } from "firebase/app";

export default function SignupPage() {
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


  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await initiateEmailSignUp(auth, email, password);
    } catch (error) {
       console.error(error);
      let title = "An unexpected error occurred.";
      let description = "Please try again later.";
      if (error instanceof FirebaseError) {
         switch (error.code) {
           case 'auth/email-already-in-use':
             title = 'Sign-up Failed';
             description = 'An account with this email address already exists.';
             break;
           case 'auth/weak-password':
             title = 'Sign-up Failed';
             description = 'The password is too weak. Please choose a stronger password.';
             break;
           default:
            title = 'Sign-up Failed';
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
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Enter your information to create an account.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSignUp}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" placeholder="John Doe" required />
            </div>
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
            <Button className="w-full" type="submit">Create account</Button>
            <div className="text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Sign in
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
