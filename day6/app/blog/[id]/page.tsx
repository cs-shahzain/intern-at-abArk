import Link from "next/link";

type Props = {
  params: { id: string };
};
type post={
  id:number,
  title: string,
  body:string;
}

type Comments={
    id:number
    name:string;
    body:string;
    email:string;
}
async function  fetchPost(id:string):Promise<post>{
     const res=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    return res.json();
}
async function  fetchComments(id:string){
     const res=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
    return res.json();
}
export default async function Post({ params }: Props) {
     const {id}=await params;
     const post= await fetchPost(id);
    const comments=await fetchComments(id);

   
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
         <Link
          href="/blog"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300"
        >
          Go to Blogs
        </Link>
      {/* Post */}
      <article className="mb-8 p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{post.title}</h1>
        <p className="text-gray-700 leading-relaxed">{post.body}</p>
      </article>

      {/* Comments */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Comments ({comments.length})
        </h2>
        <ul className="space-y-4">
          {comments.map((c:Comments) => (
            <li
              key={c.id}
              className="p-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm"
            >
              <strong className="block text-gray-900 mb-1">
                {c.name}{" "}
                <span className="text-gray-500 text-sm">({c.email})</span>
              </strong>
              <p className="text-gray-700">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
