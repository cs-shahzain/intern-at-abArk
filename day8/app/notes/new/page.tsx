import { createNote } from "@/actions/action";

export default function NewNotePage() {
  return (
    <form action={createNote} className="p-4 flex flex-col gap-2">
      <h1 className="text-2xl font-bold">Create New Note</h1>
      <input name="title" placeholder="Title" className="border p-2"/>
      <textarea name="content" placeholder="Content" rows={5} className="border p-2"/>
      <button type="submit" className="btn mt-2">Create Note</button>
    </form>
  );
}
