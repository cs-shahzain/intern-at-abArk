"use client";

import Link from "next/link";

export default function Error() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-4">
      <h2 className="text-3xl font-bold text-red-600">Something went wrong 😢</h2>
     

      <Link
        href="/blog"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Back to Blog
      </Link>
    </div>
  );
}
