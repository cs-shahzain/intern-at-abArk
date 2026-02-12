"use client"

import { useActionState } from "react"
import { submitFormData } from "../contact/action"


type ActionState = {
    success: boolean,
    error: string | null
}

const initialState: ActionState = {
    success: false,
    error: null
}

export default function ContactForm() {
    const [state,action, pending] = useActionState<ActionState, FormData>(submitFormData, initialState)

   

    return (
        <>
       
       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-4 flex items-center justify-center">
  <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-10 border border-gray-100">
    
    <h2 className="text-3xl font-extrabold text-gray-800 mb-2 text-center tracking-tight">
      Message Here
    </h2>
    <p className="text-center text-gray-500 mb-8">
      We love to hear from you
    </p>

    <form action={action} className="flex flex-col gap-6">
      <div>
        <input
          name="name"
          placeholder="Your Name"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
          required
        />
      </div>

      <div>
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
          required
        />
      </div>

      <div>
        <textarea
          name="message"
          placeholder="Your Message"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm resize-none h-36"
          required
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-xl active:scale-[0.98]"
      >
        {pending ? "Sending Message..." : "Send Message "}
      </button>

      {state.error && <p className="text-red-500 mt-2 text-center font-medium">{state.error}</p>}
      {state.success && <p className="text-green-500 mt-2 text-center font-medium">Message sent successfully! ✅</p>}
    </form>
  </div>
</div>

        </>
  )
}