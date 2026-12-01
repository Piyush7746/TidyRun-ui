import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <Sparkles className="h-10 w-10" aria-hidden="true" />
      <h1 className="text-4xl font-semibold tracking-tight">TidyRun</h1>
      <p className="max-w-md text-base opacity-70">
        Next.js + Supabase frontend, talking to the TidyRun Express API.
      </p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-md bg-foreground px-4 py-2 text-background">
          Log in
        </Link>
        <Link href="/dashboard" className="rounded-md border px-4 py-2">
          Dashboard
        </Link>
      </div>
    </main>
  );
}
