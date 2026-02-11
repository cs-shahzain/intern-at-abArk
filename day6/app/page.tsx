import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Blog</h1>
      <p>
        Go to <Link href="/blog">Blog</Link>
      </p>
    </div>
  );
}
