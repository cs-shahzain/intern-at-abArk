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
    <div className="max-w-xl mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Posts</h1>
      <ul className="divide-y divide-gray-300">
        {posts.map((p: post) => (
          <li
            key={p.id}
            className="py-2 px-4 hover:bg-gray-100 rounded transition-colors"
          >
            <span className="font-semibold text-gray-700">{p.id}.</span>{" "}
            <span className="text-gray-800">{p.title}</span>
             <span className="text-gray-800">{p.body}</span>
            <Link
              href={`/blog/${p.id}`}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Read More
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
