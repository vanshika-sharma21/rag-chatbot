import { SignInButton, SignOutButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { Button } from "./ui/button";

export const Navigation = () => {
  return (
    <nav className="w-full border-b border-gray-100 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-tight text-gray-900">
          RAG Chatbot
        </h1>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <SignedOut>
            <SignInButton mode="modal">
              <Button
                variant="ghost"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-md"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button
                className="text-sm font-medium px-5 py-2 bg-gray-900 text-white hover:bg-gray-800 rounded-lg shadow-sm transition-colors"
              >
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <SignOutButton>
              <Button
                variant="outline"
                className="text-sm font-medium px-5 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Sign Out
              </Button>
            </SignOutButton>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};