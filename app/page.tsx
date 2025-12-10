import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          SecureCorp Cloud
        </h1>
        <p className="text-xl text-gray-300">Zero Trust Architecture Implementation</p>
        <div className="flex gap-4 justify-center mt-8">
          <Link href="/login" className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
            Employee Login
          </Link>
          <Link href="/about" className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition">
            Learn More
          </Link>
        </div>
      </div>
    </main>
  );
}