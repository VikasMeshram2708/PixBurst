"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { ModeToggle } from "../mode-toggle";
import { Button } from "../ui/button";
import { Loader2, UserCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export default function Navbar() {
  const { data, status } = useSession();
  return (
    <nav className="p-4">
      <div className="max-w-7xl  mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pix Burst</h1>
        <div className="flex items-center gap-4">
          {status === "loading" ? (
            <Loader2 className="animate-spin duration-300" />
          ) : status === "authenticated" ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <UserCircle />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={() => signOut()}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button type="button" onClick={async () => await signIn("google")}>
              Sign In / Sign Up
            </Button>
          )}
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
