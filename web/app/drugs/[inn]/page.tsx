import { neon } from "@neondatabase/serverless";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const runtime = "edge";
export const revalidate = 86400; // cache 24h

const COUNTRY_NAMES: Record<string, string> = {
  ZA: "South Africa", GH: "Ghana", NG: "Nigeria", CI: "Côte d'Ivoire",
  SN: "Senegal", EG: "Egypt", UG: "Uganda", MW: "Malawi", TN: "Tunisia",
  MA: "Morocco", ZM: "Zambia", ZW: "Zimbabwe", MG: "Madagascar",
  KE: "Kenya", RW: "Rwanda", TZ: "Tanzania", ET: "Ethiopia",
};

const COUNTRY_SLUGS: Record<string, string> = {
  ZA: "south-africa", GH: "ghana", NG: "nigeria", CI: "cote-divoire",
  SN: "senegal", EG: "egypt", UG: "uganda", MW: "malawi", TN: "tunisia",
  MA: "morocco", ZM: "zambia", ZW: "zimbabwe", MG: "madagascar",
  KE: "kenya", RW: "rwanda", TZ: "tanzania", ET: "ethiopia",
};

const FLAGS: Record<string, string> = {
  ZA: "🇿🇦", GH: "🇬🇭", NG: "🇳🇬", CI: "🇨🇮", SN: "🇸🇳", EG: "🇪🇬",
  UG: "🇺🇬", MW: "🇲🇼", TN: "🇹🇳", MA: "🇲🇦", ZM: "🇿🇲", ZW: "🇿🇼",
  MG: "🇲🇬", KE: "🇰🇪", RW: "🇷🇼", TZ: "🇹🇿", ET: "🇪🇹",
};

function innToSlug(inn: string) {
  return inn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function slugToSearchTerm(slug: string) {
  return slug.replace(/-/g, " ");
}

function titleCase(s: string) {
  return s.replace(/\b\w/g, c => c.toUpperCase());
}

type Registration = {
  id: string;
  inn: string;
  brand_name: string | null;
  country_code: string;
  registration_no: string | null;
  holder: string | null;
  status: string;
  expiry_date: string | null;
  dosage_forms: string[];
};

type CountrySummary = {
  country_code: string;
  count: number;
  active: number;
  sample_brands: string[];
};

async function getData(innSlug: string) {
  const sql = neon(process.env.DATABASE_URL!);
  const searchTerm = slugToSearchTerm(innSlug);

  // Find matching INN
  const innRows = await sql`
    SELECT DISTINCT inn FROM registrations
    WHERE lower(regexp_replace(trim(inn), '[^a-zA-Z0-9]+', '-', 'g')) = ${innSlug}
       OR lower(trim(inn)) ILIKE ${searchTerm}
    LIMIT 1
  `;

  if (!innRows.length) return null;
  const canonicalINN = innRows[0].inn as string;

  // Summary by country
  const summaries = await sql`
    SELECT
      country_code,
      COUNT(*)::int as count,
      COUNT(*) FILTER (WHERE status = 'active')::int as active,
      array_agg(DISTINCT brand_name ORDER BY brand_name) FILTER (WHERE brand_name IS NOT NULL) as brands
    FROM registrations
    WHERE lower(regexp_replace(trim(inn), '[^a-zA-Z0-9]+', '-', 'g')) = ${innSlug}
       OR lower(trim(inn)) ILIKE ${searchTerm}
    GROUP BY country_code
    ORDER BY count DESC
  `;

  // Recent registrations sample
  const records = await sql`
    SELECT id, inn, brand_name, country_code, registration_no, holder, status, expiry_date, dosage_forms
    FROM registrations
    WHERE lower(regexp_replace(trim(inn), '[^a-zA-Z0-9]+', '-', 'g')) = ${innSlug}
       OR lower(trim(inn)) ILIKE ${searchTerm}
    ORDER BY expiry_date DESC NULLS LAST
    LIMIT 50
  `;

  return { canonicalINN, summaries, records };
}

export async function generateMetadata({ params }: { params: Promise<{ inn: string }> }): Promise<Metadata> {
  const { inn: innSlug } = await params;
  const displayName = titleCase(slugToSearchTerm(innSlug));

  return {
    title: `${displayName} — Registration Status Across Africa | AfricaRegulatory`,
    description: `Check ${displayName} registration status across 16 African markets. View active approvals, registration holders, expiry dates, and dosage forms from official national drug registers.`,
    openGraph: {
      title: `${displayName} in Africa — Drug Registration Status`,
      description: `Official registration data for ${displayName} across Nigeria, Kenya, Ghana, South Africa, and 12 more African markets.`,
    },
  };
}

export default async function DrugPage({ params }: { params: Promise<{ inn: string }> }) {
  const { inn: innSlug } = await params;
  const data = await getData(innSlug);

  if (!data) notFound();

  const { canonicalINN, summaries, records } = data;
  const displayName = titleCase(canonicalINN);
  const totalCount = (summaries as CountrySummary[]).reduce((a, s) => a + (s as any).count, 0);
  const activeCount = (summaries as CountrySummary[]).reduce((a, s) => a + (s as any).active, 0);
  const countryCount = summaries.length;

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
            <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">Sign in</Link>
            <Link href="/signup" className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">Sign up free</Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-900">{displayName}</span>
        </nav>

        {/* Hero */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{displayName}</h1>
          <p className="text-gray-500 text-lg">
            {totalCount.toLocaleString()} registrations across {countryCount} African {countryCount === 1 ? "market" : "markets"} —&nbsp;
            {activeCount.toLocaleString()} active
          </p>
        </div>

        {/* Country grid */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Markets with {displayName}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {(summaries as any[]).map((s) => {
              const flag = FLAGS[s.country_code] ?? "🌍";
              const name = COUNTRY_NAMES[s.country_code] ?? s.country_code;
              const slug = COUNTRY_SLUGS[s.country_code];
              const card = (
                <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{flag}</span>
                    <span className="font-medium text-gray-900 text-sm">{name}</span>
                  </div>
                  <div className="text-xs text-gray-500">{s.count} registration{s.count !== 1 ? "s" : ""}</div>
                  <div className="text-xs text-green-600 font-medium">{s.active} active</div>
                </div>
              );
              return slug ? (
                <Link key={s.country_code} href={`/drugs/${innSlug}/${slug}`}>{card}</Link>
              ) : (
                <div key={s.country_code}>{card}</div>
              );
            })}
          </div>
        </section>

        {/* Records table */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent registrations</h2>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Brand / Product</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Market</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Holder</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Expires</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(records as Registration[]).map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/record/${r.id}`} className="font-medium text-blue-600 hover:underline line-clamp-1">
                        {r.brand_name || r.inn}
                      </Link>
                      {r.dosage_forms?.length > 0 && (
                        <div className="text-xs text-gray-400">{r.dosage_forms.slice(0, 2).join(", ")}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5">
                        <span>{FLAGS[r.country_code] ?? "🌍"}</span>
                        <span className="text-gray-700">{COUNTRY_NAMES[r.country_code] ?? r.country_code}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs max-w-[160px] truncate">{r.holder ?? "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        r.status === "active" ? "bg-green-100 text-green-700" :
                        r.status === "expired" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-600"
                      }`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {r.expiry_date ? new Date(r.expiry_date).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalCount > 50 && (
            <p className="text-center text-sm text-gray-400 mt-4">
              Showing 50 of {totalCount.toLocaleString()} registrations.{" "}
              <Link href="/signup" className="text-blue-600 hover:underline">Sign up free</Link> to search and export all.
            </p>
          )}
        </section>

        {/* SEO text */}
        <section className="mt-12 prose prose-gray max-w-none">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">{displayName} in Africa — Regulatory Overview</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {displayName} is registered across {countryCount} African markets with {totalCount.toLocaleString()} total product registrations
            on file. Data is sourced directly from official national drug regulatory authorities including{" "}
            {(summaries as any[]).slice(0, 4).map(s => COUNTRY_NAMES[s.country_code] ?? s.country_code).join(", ")}{summaries.length > 4 ? ` and ${summaries.length - 4} more` : ""}.
            AfricaRegulatory refreshes this data daily from official government sources.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mt-2">
            Of the {totalCount.toLocaleString()} registrations, {activeCount.toLocaleString()} ({Math.round(activeCount / totalCount * 100)}%) are currently active.
            Regulatory affairs teams use AfricaRegulatory to track registration expiry dates, identify market incumbents,
            and monitor approval status across African markets without manual monitoring of each national regulator.
          </p>
        </section>
      </div>
    </main>
  );
}
