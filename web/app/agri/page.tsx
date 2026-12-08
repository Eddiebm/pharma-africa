export const runtime = "edge";

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "African Agrochemical & Pesticide Registrations — AfricaRegulatory",
  description: "Search pesticide and agrochemical registrations across African regulatory authorities. Kenya PCPB, Nigeria NAFDAC, South Africa NDA and more — one unified database.",
  alternates: { canonical: "https://africaregulatory.com/agri" },
};

const MARKETS = [
  { name: "Kenya",        code: "KE", regulator: "PCPB",       registrations: "1,000+",    status: "live" },
  { name: "Nigeria",      code: "NG", regulator: "NAFDAC",      registrations: "Coming soon", status: "soon" },
  { name: "South Africa", code: "ZA", regulator: "DALRRD",      registrations: "Coming soon", status: "soon" },
  { name: "Ghana",        code: "GH", regulator: "EPA Ghana",   registrations: "Coming soon", status: "soon" },
  { name: "Zimbabwe",     code: "ZW", regulator: "MCAZ",        registrations: "Coming soon", status: "soon" },
  { name: "Uganda",       code: "UG", regulator: "MAAIF",       registrations: "Coming soon", status: "soon" },
  { name: "Tanzania",     code: "TZ", regulator: "TPRI",        registrations: "Coming soon", status: "soon" },
  { name: "Rwanda",       code: "RW", regulator: "RAB",         registrations: "Coming soon", status: "soon" },
];

export default function AgriPage() {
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
            <Link href="/agri" className="text-sm font-medium text-blue-600">Agri</Link>
            <Link href="/devices" className="text-sm text-gray-600 hover:text-gray-900">Devices</Link>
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
            <span className="px-4 py-2 text-sm rounded-full bg-green-600 text-white font-medium">Agrochemicals</span>
            <Link href="/devices" className="px-4 py-2 text-sm rounded-full border border-gray-200 text-gray-600 hover:border-gray-300 bg-white">Medical Devices</Link>
            <Link href="/food" className="px-4 py-2 text-sm rounded-full border border-gray-200 text-gray-600 hover:border-gray-300 bg-white">Food Safety</Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">African Agrochemical & Pesticide Registrations</h1>
          <p className="text-lg text-gray-500 max-w-2xl">
            1,000+ pesticide and agrochemical registrations across African regulatory authorities — searchable, filterable, and continuously updated.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {MARKETS.map(m => (
            <div
              key={m.code}
              className={`bg-white border rounded-xl p-5 ${m.status === "live" ? "border-green-200 hover:border-green-300 hover:shadow-sm transition-all" : "border-gray-200 opacity-60"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-gray-900">{m.name}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">{m.regulator}</p>
                </div>
                <div className="text-right">
                  {m.status === "live" ? (
                    <>
                      <div className="text-sm font-semibold text-gray-700">{m.registrations}</div>
                      <div className="text-xs text-gray-400">registrations</div>
                    </>
                  ) : (
                    <span className="text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 px-2 py-1 rounded-full">Coming soon</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-green-50 border border-green-100 rounded-xl p-6 text-center">
          <p className="font-semibold text-gray-900 mb-1">Search pesticide registrations across Africa</p>
          <p className="text-sm text-gray-500 mb-4">Find registered herbicides, fungicides, insecticides, and more. Filter by active ingredient, registrant, or country.</p>
          <Link href="/signup" className="inline-block px-6 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors">
            Start searching free →
          </Link>
        </div>
      </div>
    </div>
  );
}
