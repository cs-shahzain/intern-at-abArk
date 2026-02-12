import Link from "next/link";
type post={
  id:number,
  title: string,
  body:string;
}


export default async function BlogPosts() {
  const res=await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts=await res.json();

  return(
    <div className="max-w-2xl mx-auto mt-10 px-4">
  <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
    Blog Posts
  </h1>

  <ul className="space-y-4">
    {posts.map((p: post) => (
      <li
        key={p.id}
        className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
      >
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          {p.id}. {p.title}
        </h2>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {p.body}
        </p>

        <Link
          href={`/blog/${p.id}`}
          className="inline-block text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Read More →
        </Link>
      </li>
    ))}
  </ul>
</div>
  );
}
