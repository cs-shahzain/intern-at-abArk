"use server"
import prisma  from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/dist/client/components/navigation";

// Create Note
export async function createNote(formData: FormData): Promise<void> {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    throw new Error("Title and content required");
  }

  await prisma.note.create({ data: { title, content } });
  revalidatePath("/notes");
}

// Update Note


export async function updateNote(formData: FormData) {
  try {
    const id = formData.get("id")  // FormDataEntryValue | null
    const title = formData.get("title") as string
    const content = formData.get("content") as string

    if (!id) throw new Error("ID is required")  // ✅ handle null

    await prisma.note.update({
      where: { id: id.toString() },  // ✅ convert to string
      data: { title, content },
    })

    revalidatePath("/notes")
    revalidatePath(`/notes/${id}`)
    
  } catch (err) {
    console.error(err)
    throw new Error("Failed to update note")
  }
  redirect("/notes");
}




// Delete Note
export async function deleteNote(id: string): Promise<void> {
  await prisma.note.delete({ where: { id } });
  revalidatePath("/notes");
}
