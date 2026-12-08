"use client";

import { useState, FormEvent } from "react";

const COUNTRIES = [
  { code: "", name: "All markets" },
  { code: "ZA", name: "South Africa" },
  { code: "GH", name: "Ghana" },
  { code: "NG", name: "Nigeria" },
  { code: "CI", name: "Côte d'Ivoire" },
  { code: "SN", name: "Senegal" },
  { code: "EG", name: "Egypt" },
  { code: "UG", name: "Uganda" },
  { code: "MW", name: "Malawi" },
  { code: "TN", name: "Tunisia" },
  { code: "MA", name: "Morocco" },
  { code: "ZM", name: "Zambia" },
  { code: "ZW", name: "Zimbabwe" },
  { code: "MG", name: "Madagascar" },
  { code: "KE", name: "Kenya" },
  { code: "RW", name: "Rwanda" },
  { code: "TZ", name: "Tanzania" },
];

const PRODUCT_TYPES = [
  { code: "", name: "All types" },
  { code: "pharma", name: "Pharmaceuticals" },
  { code: "devices", name: "Medical Devices" },
  { code: "food", name: "Food Safety" },
];

interface Props {
  onSearch: (q: string, country: string, type: string) => void;
  loading: boolean;
  initialType?: string;
}

export default function SearchBar({ onSearch, loading, initialType = "" }: Props) {
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [type, setType] = useState(initialType);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q, country, type);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Drug name, INN, device name (e.g. amoxicillin, glucometer)"
          className="flex-1 px-4 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          autoFocus
        />
        <button
          type="submit"
          disabled={loading || !q.trim()}
          className="px-6 py-3 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Search
        </button>
      </div>
      <div className="flex gap-2">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-600"
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-600"
        >
          {PRODUCT_TYPES.map((t) => (
            <option key={t.code} value={t.code}>{t.name}</option>
          ))}
        </select>
      </div>
    </form>
  );
}
