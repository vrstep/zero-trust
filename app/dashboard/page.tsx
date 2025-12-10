import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <nav className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow">
        <h1 className="text-2xl font-bold">Employee Portal</h1>
        <div className="flex items-center gap-4">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            Role: {session?.user.role.toUpperCase()}
          </span>
          <Link href="/api/auth/signout" className="text-red-600 hover:underline">
            Sign Out
          </Link>
        </div>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h2 className="text-xl font-semibold mb-2">My Profile</h2>
          <p>Email: {session?.user.email}</p>
          <p>Session Expires in: 15 minutes (Zero Trust Policy)</p>
        </div>

        {/* Least Privilege: Only show this link if admin */}
        {session?.user.role === "admin" && (
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
            <h2 className="text-xl font-semibold mb-2">Admin Controls</h2>
            <p className="text-gray-600 mb-4">Access sensitive system configurations.</p>
            <Link href="/admin" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
              Go to Admin Panel
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}