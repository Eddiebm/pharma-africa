export const runtime = "edge";

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "African Medical Device Registrations — AfricaRegulatory",
  description: "Search medical device registrations across African regulatory authorities. SAHPRA, NAFDAC, PPB, FDA Ghana and more — one unified database.",
  alternates: { canonical: "https://africaregulatory.com/devices" },
};

const MARKETS = [
  { name: "South Africa", code: "ZA", regulator: "SAHPRA",    status: "coming_soon" },
  { name: "Nigeria",      code: "NG", regulator: "NAFDAC",    status: "coming_soon" },
  { name: "Kenya",        code: "KE", regulator: "KEBS / PPB",status: "coming_soon" },
  { name: "Ghana",        code: "GH", regulator: "FDA Ghana", status: "coming_soon" },
  { name: "Egypt",        code: "EG", regulator: "EDA",       status: "coming_soon" },
  { name: "Morocco",      code: "MA", regulator: "DMP",       status: "coming_soon" },
  { name: "Tunisia",      code: "TN", regulator: "DPM",       status: "coming_soon" },
  { name: "Uganda",       code: "UG", regulator: "NDA",       status: "coming_soon" },
];

export default function DevicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">AfricaRegulatory</Link>
            <p className="text-xs text-gray-500">African Pharmaceutical Regulatory Intelligence</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/markets" className="text-sm text-gray-600 hover:text-gray-900">Pharma</Link>
            <Link href="/devices" className="text-sm font-medium text-blue-600">Devices</Link>
            <Link href="/food" className="text-sm text-gray-600 hover:text-gray-900">Food</Link>
            <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">Sign in</Link>
            <Link href="/signup" className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">Sign up free</Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-4">
          <div className="flex gap-2 mb-6">
            <Link href="/markets" className="px-4 py-2 text-sm rounded-full border border-gray-200 text-gray-600 hover:border-gray-300 bg-white">Pharmaceuticals</Link>
            <span className="px-4 py-2 text-sm rounded-full bg-blue-600 text-white font-medium">Medical Devices</span>
            <Link href="/food" className="px-4 py-2 text-sm rounded-full border border-gray-200 text-gray-600 hover:border-gray-300 bg-white">Food Safety</Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">African Medical Device Registrations</h1>
          <p className="text-lg text-gray-500 max-w-2xl">
            Medical device registration data across African regulatory authorities — in one place. We&apos;re actively building this database. Sign up to be notified when your market goes live.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex items-start gap-3">
          <span className="text-amber-500 text-lg mt-0.5">🔔</span>
          <div>
            <p className="font-medium text-gray-900 text-sm">Medical device data is being added</p>
            <p className="text-sm text-gray-500 mt-0.5">We&apos;re working directly with regulatory authorities to bring device registration data online. Sign up to be notified when each market launches.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {MARKETS.map(m => (
            <div
              key={m.code}
              className="bg-white border border-gray-200 rounded-xl p-5 opacity-70"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-gray-900">{m.name}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">{m.regulator}</p>
                </div>
                <span className="text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 px-2 py-1 rounded-full">Coming soon</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">
          <p className="font-semibold text-gray-900 mb-1">Get early access to medical device data</p>
          <p className="text-sm text-gray-500 mb-4">Join the waitlist and we&apos;ll notify you when device registrations go live for your market.</p>
          <Link href="/signup" className="inline-block px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Join waitlist →
          </Link>
        </div>
      </div>
    </div>
  );
}
