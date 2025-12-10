// app/about/page.tsx
import Link from "next/link";
import { ShieldCheck, Lock, UserCheck, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About SecureCorp</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          We implement the Next-Generation Zero Trust Architecture to protect enterprise assets in the cloud.
        </p>
        <Link href="/" className="inline-block mt-8 text-blue-400 hover:text-blue-300 underline">
          &larr; Back to Home
        </Link>
      </div>

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Our Security Principles</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Traditional security models operate on the assumption that everything inside an organization's network can be trusted. 
              Zero Trust assumes a breach and verifies each request as though it originates from an open network.
            </p>
            
            <ul className="space-y-4 mt-4">
              <li className="flex items-start gap-3">
                <ShieldCheck className="text-emerald-500 w-6 h-6 flex-shrink-0" />
                <span><strong>Never Trust, Always Verify:</strong> Every access request is fully authenticated, authorized, and encrypted.</span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="text-blue-500 w-6 h-6 flex-shrink-0" />
                <span><strong>Least Privilege Access:</strong> Users are granted only the minimum access necessary to perform their jobs.</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-purple-500 w-6 h-6 flex-shrink-0" />
                <span><strong>Session Management:</strong> Automatic timeouts ensure that idle sessions do not become security vulnerabilities.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-6 border-b pb-2">Technical Implementation</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span>Frontend Framework</span>
                <span className="font-semibold text-gray-900">Next.js 14 (App Router)</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span>Authentication</span>
                <span className="font-semibold text-gray-900">NextAuth v5 (JWT Strategy)</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span>Styling</span>
                <span className="font-semibold text-gray-900">Tailwind CSS</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span>Cloud Provider</span>
                <span className="font-semibold text-gray-900">AWS / Vercel</span>
              </div>
              <div className="flex justify-between pt-2">
                <span>Language</span>
                <span className="font-semibold text-gray-900">TypeScript</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-500 py-8 text-center">
        <p>&copy; 2025 SecureCorp. Built for Cloud Security Defense.</p>
      </footer>
    </div>
  );
}