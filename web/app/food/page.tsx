export const runtime = "edge";

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "African Food Safety Approvals — AfricaRegulatory",
  description: "Search food product approvals across African regulatory authorities. NAFDAC, KEBS, FDA Ghana and more — one unified database.",
  alternates: { canonical: "https://africaregulatory.com/food" },
};

const MARKETS = [
  { name: "Nigeria",      code: "NG", regulator: "NAFDAC",    status: "coming_soon" },
  { name: "Kenya",        code: "KE", regulator: "KEBS",      status: "coming_soon" },
  { name: "Ghana",        code: "GH", regulator: "FDA Ghana", status: "coming_soon" },
  { name: "South Africa", code: "ZA", regulator: "DAFF / SAHPRA", status: "coming_soon" },
  { name: "Egypt",        code: "EG", regulator: "EDA",       status: "coming_soon" },
  { name: "Senegal",      code: "SN", regulator: "DISP",      status: "coming_soon" },
  { name: "Morocco",      code: "MA", regulator: "ONSSA",     status: "coming_soon" },
  { name: "Ethiopia",     code: "ET", regulator: "EFDA",      status: "coming_soon" },
];

export default function FoodPage() {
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
            <Link href="/devices" className="text-sm text-gray-600 hover:text-gray-900">Devices</Link>
            <Link href="/food" className="text-sm font-medium text-blue-600">Food</Link>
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
            <Link href="/devices" className="px-4 py-2 text-sm rounded-full border border-gray-200 text-gray-600 hover:border-gray-300 bg-white">Medical Devices</Link>
            <span className="px-4 py-2 text-sm rounded-full bg-blue-600 text-white font-medium">Food Safety</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">African Food Safety Approvals</h1>
          <p className="text-lg text-gray-500 max-w-2xl">
            Food product approvals and safety certifications across African regulatory authorities — in one place. Sign up to be notified when your market goes live.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex items-start gap-3">
          <span className="text-amber-500 text-lg mt-0.5">🔔</span>
          <div>
            <p className="font-medium text-gray-900 text-sm">Food safety data is being added</p>
            <p className="text-sm text-gray-500 mt-0.5">We&apos;re aggregating food product approval data from national authorities. FMCG companies, importers, and distributors — sign up to be first to access it.</p>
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
          <p className="font-semibold text-gray-900 mb-1">Get early access to food safety data</p>
          <p className="text-sm text-gray-500 mb-4">Join the waitlist — we&apos;ll notify you when approvals go live for your market.</p>
          <Link href="/signup" className="inline-block px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Join waitlist →
          </Link>
        </div>
      </div>
    </div>
  );
}
