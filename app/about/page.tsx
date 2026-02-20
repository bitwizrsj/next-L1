"use client";
import Navbar from "@/component/Navbar";
import Link from "next/link";

export default function About() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <Navbar />
            <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                    This is the about page.
                </h1>
                {/* redirecting to home */}
                <Link href="/" className="mt-8 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    Go back to home
                </Link>
            </main>
        </div>

        
    )
}