export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-md">
        <div className="w-5 h-5 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-700 font-medium">Loading...</span>
      </div>
    </div>
  );
}
