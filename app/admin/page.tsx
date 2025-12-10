import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  // ZERO TRUST ENFORCEMENT:
  // 1. Check if user is logged in
  if (!session) {
    redirect("/login");
  }

  // 2. Check if user has specific 'admin' privilege
  // If a normal user ('user@company.com') tries to access this, they get kicked out.
  if (session.user.role !== "admin") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 text-red-900">
        <h1 className="text-4xl font-bold mb-4">403 Forbidden</h1>
        <p className="text-lg">You do not have permission to view this sensitive data.</p>
        <p className="text-sm mt-4 text-gray-600">Incident logged and reported to security.</p>
        <a href="/dashboard" className="mt-6 underline hover:text-red-700">Return to Safety</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Command Center</h1>
            <p className="text-gray-500">Zero Trust Network Access (ZTNA) Enabled</p>
          </div>
          <div className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow">
            Admin: {session.user.name}
          </div>
        </header>

        {/* Dummy Admin Data Visualization */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Active Sessions</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">1</p>
            <span className="text-green-600 text-sm">● System Secure</span>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Failed Login Attempts</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">14</p>
            <span className="text-red-600 text-sm">Last: 172.16.0.4 (Blocked)</span>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Server Revenue</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">$1,240,000</p>
            <span className="text-gray-400 text-sm">Confidential Data</span>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="mt-10 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-bold text-gray-800">Security Audit Logs</h3>
          </div>
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-900 font-semibold">
              <tr>
                <th className="px-6 py-3">Timestamp</th>
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Action</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4">2025-12-10 10:42:01</td>
                <td className="px-6 py-4">admin@company.com</td>
                <td className="px-6 py-4">Access Sensitive DB</td>
                <td className="px-6 py-4 text-green-600">Allowed</td>
              </tr>
              <tr>
                <td className="px-6 py-4">2025-12-10 10:45:15</td>
                <td className="px-6 py-4">user@company.com</td>
                <td className="px-6 py-4">Access Admin Panel</td>
                <td className="px-6 py-4 text-red-600">Denied (RBAC)</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-8">
            <a href="/dashboard" className="text-blue-600 hover:underline">&larr; Back to Dashboard</a>
        </div>
      </div>
    </div>
  );
}