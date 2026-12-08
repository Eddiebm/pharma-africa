import { neon } from "@neondatabase/serverless";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const runtime = "edge";
export const revalidate = 86400;

const MARKETS: Record<string, { name: string; code: string; flag: string; regulator: string }> = {
  "south-africa": { name: "South Africa", code: "ZA", flag: "🇿🇦", regulator: "SAHPRA" },
  ghana:          { name: "Ghana",         code: "GH", flag: "🇬🇭", regulator: "FDA Ghana" },
  nigeria:        { name: "Nigeria",       code: "NG", flag: "🇳🇬", regulator: "NAFDAC" },
  "cote-divoire": { name: "Côte d'Ivoire", code: "CI", flag: "🇨🇮", regulator: "AIRP" },
  senegal:        { name: "Senegal",       code: "SN", flag: "🇸🇳", regulator: "ARP" },
  egypt:          { name: "Egypt",         code: "EG", flag: "🇪🇬", regulator: "EDA" },
  uganda:         { name: "Uganda",        code: "UG", flag: "🇺🇬", regulator: "NDA" },
  malawi:         { name: "Malawi",        code: "MW", flag: "🇲🇼", regulator: "PMRA" },
  tunisia:        { name: "Tunisia",       code: "TN", flag: "🇹🇳", regulator: "DPM" },
  morocco:        { name: "Morocco",       code: "MA", flag: "🇲🇦", regulator: "DMP" },
  zambia:         { name: "Zambia",        code: "ZM", flag: "🇿🇲", regulator: "ZAMRA" },
  zimbabwe:       { name: "Zimbabwe",      code: "ZW", flag: "🇿🇼", regulator: "MCAZ" },
  madagascar:     { name: "Madagascar",    code: "MG", flag: "🇲🇬", regulator: "AGMED" },
  kenya:          { name: "Kenya",         code: "KE", flag: "🇰🇪", regulator: "PPB" },
  rwanda:         { name: "Rwanda",        code: "RW", flag: "🇷🇼", regulator: "RDA" },
  tanzania:       { name: "Tanzania",      code: "TZ", flag: "🇹🇿", regulator: "TMDA" },
  ethiopia:       { name: "Ethiopia",      code: "ET", flag: "🇪🇹", regulator: "EFDA" },
};

function slugToSearchTerm(slug: string) {
  return slug.replace(/-/g, " ");
}

function titleCase(s: string) {
  return s.replace(/\b\w/g, c => c.toUpperCase());
}

async function getData(innSlug: string, countrySlug: string) {
  const market = MARKETS[countrySlug];
  if (!market) return null;

  const sql = neon(process.env.DATABASE_URL!);
  const searchTerm = slugToSearchTerm(innSlug);

  const records = await sql`
    SELECT id, inn, brand_name, country_code, registration_no, holder, local_agent,
           status, expiry_date, dosage_forms, source_url, last_verified
    FROM registrations
    WHERE country_code = ${market.code}
      AND (
        lower(regexp_replace(trim(inn), '[^a-zA-Z0-9]+', '-', 'g')) = ${innSlug}
        OR lower(trim(inn)) ILIKE ${searchTerm}
      )
    ORDER BY expiry_date DESC NULLS LAST
  `;

  if (!records.length) return null;

  const canonicalINN = records[0].inn as string;
  return { market, records, canonicalINN };
}

export async function generateMetadata({
  params,
}: { params: Promise<{ inn: string; country: string }> }): Promise<Metadata> {
  const { inn: innSlug, country: countrySlug } = await params;
  const market = MARKETS[countrySlug];
  const drugName = titleCase(slugToSearchTerm(innSlug));
  const countryName = market?.name ?? titleCase(countrySlug);
  const regulator = market?.regulator ?? "";

  return {
    title: `${drugName} — ${countryName} (${regulator}) | AfricaRegulatory`,
    description: `Official ${regulator} registration data for ${drugName} in ${countryName}. View brand names, registration numbers, holders, expiry dates, and dosage forms.`,
    openGraph: {
      title: `${drugName} registered in ${countryName} — ${regulator} data`,
      description: `Find all ${regulator}-registered products containing ${drugName} in ${countryName}.`,
    },
  };
}

export default async function DrugCountryPage({
  params,
}: { params: Promise<{ inn: string; country: string }> }) {
  const { inn: innSlug, country: countrySlug } = await params;
  const data = await getData(innSlug, countrySlug);
  if (!data) notFound();

  const { market, records, canonicalINN } = data;
  const drugName = titleCase(canonicalINN);
  const activeRecords = (records as any[]).filter(r => r.status === "active");
  const expiredRecords = (records as any[]).filter(r => r.status === "expired");

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600">AfricaRegulatory</Link>
            <p className="text-xs text-gray-500">African Pharmaceutical Regulatory Intelligence</p>
          </div>
          <div className="flex gap-3">
            <Link href="/markets" className="text-sm text-gray-600 hover:text-gray-900">Markets</Link>
            <Link href="/signup" className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">Sign up free</Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6 flex flex-wrap gap-1 items-center">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span>›</span>
          <Link href={`/drugs/${innSlug}`} className="hover:text-gray-700">{drugName}</Link>
          <span>›</span>
          <span className="text-gray-900">{market.name}</span>
        </nav>

        {/* Hero */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{market.flag}</span>
            <h1 className="text-3xl font-bold text-gray-900">{drugName} in {market.name}</h1>
          </div>
          <p className="text-gray-500 text-lg">
            {records.length} product{records.length !== 1 ? "s" : ""} registered with {market.regulator} —{" "}
            <span className="text-green-600 font-medium">{activeRecords.length} active</span>
            {expiredRecords.length > 0 && <span className="text-gray-400">, {expiredRecords.length} expired</span>}
          </p>
        </div>

        {/* Records */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Brand / Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Reg. No.</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Holder</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Expires</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(records as any[]).map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link href={`/record/${r.id}`} className="font-medium text-blue-600 hover:underline">
                      {r.brand_name || r.inn}
                    </Link>
                    {r.dosage_forms?.length > 0 && (
                      <div className="text-xs text-gray-400">{(r.dosage_forms as string[]).slice(0, 2).join(", ")}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs font-mono">{r.registration_no ?? "—"}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs max-w-[160px] truncate">{r.holder ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      r.status === "active"  ? "bg-green-100 text-green-700" :
                      r.status === "expired" ? "bg-red-100 text-red-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {r.expiry_date ? new Date(r.expiry_date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SEO copy */}
        <section className="prose prose-gray max-w-none">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            {drugName} — {market.regulator} Registration Details
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {market.regulator} ({market.name}) has {records.length} registered product{records.length !== 1 ? "s" : ""} containing {drugName},
            of which {activeRecords.length} {activeRecords.length === 1 ? "is" : "are"} currently active.
            Data is sourced directly from the official {market.regulator} drug register and refreshed daily.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mt-2">
            Track {drugName} registration expiry dates, monitor competitor approvals, and receive alerts when
            registration status changes.{" "}
            <Link href="/signup" className="text-blue-600 hover:underline">Create a free account</Link> to set up portfolio monitoring.
          </p>
        </section>
      </div>
    </main>
  );
}
