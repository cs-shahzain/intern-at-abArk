import prisma from "@/lib/prisma";
import { updateNote } from "@/actions/action";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{
        id: string
    }>
}

export default async function NotePage({ params }: Props) {
    const { id } = await params
    const numericId = id;

    if (!numericId) return notFound()

    const note = await prisma.note.findUnique({
        where: { id: numericId }
    })

    if (!note) return notFound()

  return (
       <form action={updateNote} className="p-4 max-w-md mx-auto flex flex-col gap-4 border rounded shadow-sm">
  {/* Hidden ID */}
  <input type="hidden" name="id" value={note.id} />

  {/* Title */}
  <input
    name="title"
    defaultValue={note.title}
    className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    placeholder="Title"
  />

  {/* Content */}
  <textarea
    name="content"
    defaultValue={note.content}
    rows={5}
    className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    placeholder="Content"
  />

  {/* Submit Button */}
  <button
    type="submit"
    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
  >
    Update
  </button>
</form>

    )
}
