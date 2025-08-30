"use client";
import { useSession } from "next-auth/react";
import React from "react";
import { Button } from "./ui/button";
import { signIn } from "@/actions/sign-in";
import { signOut } from "@/actions/sign-out";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { LogOut } from "lucide-react";
import { Separator } from "./ui/separator";

const AuthHeader = () => {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="h-10 w-10 animate-pulse bg-gray-200 rounded-full"></div>;
  }

  if (session?.user) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Avatar className="cursor-pointer">
            <AvatarImage src={session.user.image || ""} alt={session.user.name || "User"} />
            <AvatarFallback>
              {session.user.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
        </PopoverTrigger>
        <PopoverContent>
          <div className="p-2">
            <div className="font-medium">{session.user.name}</div>
            <div className="text-sm text-gray-500">{session.user.email}</div>
          </div>
          <Separator className="my-2" />
          <div className="p-2">
            <form action={signOut}>
              <Button type="submit" variant="ghost" className="w-full justify-start">
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <div className="flex gap-2">
      <form action={signIn}>
        <Button type="submit" variant="outline">Sign in</Button>
      </form>
      <form action={signIn}>
        <Button type="submit">Sign up</Button>
      </form>
    </div>
  );
};

export default AuthHeader;