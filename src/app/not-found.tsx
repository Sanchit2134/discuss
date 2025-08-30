import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-gray-600">Could not find the requested resource</p>
      <Link 
        href="/" 
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      >
        Return Home
      </Link>
    </div>
  )
}
