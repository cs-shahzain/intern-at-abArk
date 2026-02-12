import path from "path"
import { promises as fs } from "fs"
import { Message } from "../type/message";



export default async function MessagesPage() {
    const filePath = path.join(process.cwd(),"app","data","messages.json")
    const presentData = await fs.readFile(filePath, "utf-8")
    const messages = JSON.parse(presentData)

    return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        
  <div className="max-w-7xl mx-auto px-6 py-14">
    <h1 className="text-5xl font-extrabold text-gray-800 mb-3 text-center tracking-tight">
       All Messages
    </h1>
    <p className="text-center text-gray-500 mb-14 text-lg">
      Below are all the messages received from users
    </p>

    {messages.length === 0 ? (
      <div className="text-center py-20 bg-white/70 backdrop-blur-md rounded-xl shadow-lg">
        <p className="text-gray-500 text-xl font-medium">
          No messages yet. Be the first to send one!
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {messages.map((m: Message, i: number) => (
          <div
            key={i}
            className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-7 border border-gray-100 hover:-translate-y-1 relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

            <h3 className="text-xl font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition">
              {m.name}
            </h3>

            <p className="text-sm text-blue-500 font-medium mb-4 break-all">
              {m.email}
            </p>

            <p className="text-gray-600 leading-relaxed line-clamp-4">
              {m.message}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
</div>

  )
    
}