import Link from "next/link";

export default function Home() {
  return (
  
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center max-w-md w-full">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to My Blog
        </h1>

        <p className="text-gray-600 mb-6">
          Explore amazing posts and learn something new.
        </p>

        <Link
          href="/blog"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300"
        >
          Go to Blog
        </Link>

      </div>

    </div>
  );
}
