import axios from 'axios';
import Link from 'next/link';

type SearchParams = {
  q?: string;
  min_price?: string;
  max_price?: string;
  min_bhk?: string;
  max_bhk?: string;
  lat?: string;
  lng?: string;
  radius_km?: string;
};

type Property = {
  id: string;
  title: string;
  description: string;
  price: string;
  bhk: number;
  city: string | null;
  locality: string | null;
  imageUrls?: string[] | null;
};

async function fetchProperties(searchParams: SearchParams): Promise<Property[]> {
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:4000/api';
  const response = await axios.get<Property[]>(`${backendBase}/properties/search/hybrid`, {
    params: searchParams,
  });
  return response.data;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const properties = await fetchProperties(searchParams);

  return (
    <div className="grid gap-6 md:grid-cols-[1fr,2fr]">
      <section className="space-y-4">
        <h1 className="text-xl font-semibold">Filters</h1>
        <form className="space-y-3" action="/search" method="get">
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Keyword</label>
            <input
              name="q"
              defaultValue={searchParams.q}
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              placeholder="Park view, quiet neighbourhood..."
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Min price</label>
              <input
                name="min_price"
                defaultValue={searchParams.min_price}
                type="number"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Max price</label>
              <input
                name="max_price"
                defaultValue={searchParams.max_price}
                type="number"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Min BHK</label>
              <input
                name="min_bhk"
                defaultValue={searchParams.min_bhk}
                type="number"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Max BHK</label>
              <input
                name="max_bhk"
                defaultValue={searchParams.max_bhk}
                type="number"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Lat</label>
              <input
                name="lat"
                defaultValue={searchParams.lat}
                type="number"
                step="0.000001"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Lng</label>
              <input
                name="lng"
                defaultValue={searchParams.lng}
                type="number"
                step="0.000001"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-400">Radius (km)</label>
              <input
                name="radius_km"
                defaultValue={searchParams.radius_km}
                type="number"
                step="0.1"
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm px-4 py-2"
          >
            Apply filters
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Results</h2>
          <p className="text-xs text-slate-400">
            {properties.length} properties
          </p>
        </div>
        <div className="space-y-3">
          {properties.map((p) => (
            <Link
              key={p.id}
              href={`/property/${p.id}`}
              className="block rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 hover:border-emerald-400 transition-colors"
            >
              {p.imageUrls?.[0] ? (
                <img
                  src={p.imageUrls[0]}
                  alt={p.title}
                  className="mb-3 h-40 w-full rounded-md object-cover"
                  loading="lazy"
                />
              ) : null}
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium">{p.title}</h3>
                <div className="text-sm text-emerald-400 font-semibold">
                  ₹{Number(p.price).toLocaleString()}
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {p.description}
              </p>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>{p.bhk} BHK</span>
                <span>
                  {[p.locality, p.city].filter(Boolean).join(', ')}
                </span>
              </div>
            </Link>
          ))}
          {properties.length === 0 && (
            <p className="text-sm text-slate-400">
              No properties found. Try widening your filters.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

