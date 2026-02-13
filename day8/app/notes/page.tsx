import  prisma  from "@/lib/prisma";
import Link from "next/link";
import { Note } from "@/lib/generated/prisma";
import { deleteNote } from "@/actions/action";

export default async function NotesPage() {
  const notes: Note[] = await prisma.note.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="p-4">
  <h1 className="text-2xl font-bold mb-4">All Notes</h1>

  <Link href="/notes/new" className="btn mb-4">
    + New Note
  </Link>

  {notes.length === 0 ? (
    <p>No notes yet</p>
  ) : (
    notes.map((note) => (
      <div key={note.id} className="border p-3 mb-2 rounded">
        <h2 className="font-bold">{note.title}</h2>
        <p>{note.content}</p>
        <small>{note.createdAt.toLocaleString()}</small>

        {/* Buttons */}
        <div className="flex gap-2 mt-3">
          
          {/* View Button */}
          <Link
            href={`/notes/${note.id}`}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            View
          </Link>

          {/* Delete Button */}
          <form action={deleteNote.bind(null, note.id)}>
            <button
              type="submit"
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </form>

        </div>
      </div>
    ))
  )}
</div>

  );
}
