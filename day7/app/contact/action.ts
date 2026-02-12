"use server"
import { z } from "zod"
import path from "path"
import { promises as fs } from "fs"


const contactFormSchema = z.object({
    name : z.string().min(2, "Name must be at least 2 characters long"),
    email : z.email(),
    message: z.string().min(3, "Message must be at least 3 characters long")
})


type ActionState = {
    success: boolean,
    error : string | null
}


export async function submitFormData(prevState: ActionState, formData: FormData) : Promise<ActionState> {
    console.log('before data i am running ')
    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
    }

    const parsedData = contactFormSchema.safeParse(data)
    console.log("Parsed Data before checking:", parsedData.data)


    if(!parsedData.success){
        return {
            success: false,
            error: "Invalid Form Data"
        }
    }
   const filePath = path.join(process.cwd(),"app", "data", "messages.json")
    const presentData = await fs.readFile(filePath, "utf-8")
    const messages = JSON.parse(presentData)

    messages.push(parsedData.data)
    await fs.writeFile(filePath, JSON.stringify(messages, null, 2))


    

    return {
        success: true,
        error: null
    }
}
