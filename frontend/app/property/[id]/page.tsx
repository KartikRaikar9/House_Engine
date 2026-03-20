import axios from 'axios';
import Link from 'next/link';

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

async function fetchProperty(id: string): Promise<Property> {
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:4000/api';
  const res = await axios.get<Property>(`${backendBase}/properties/${id}`);
  return res.data;
}

async function fetchSimilar(id: string): Promise<Property[]> {
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:4000/api';
  const res = await axios.get<Property[]>(`${backendBase}/properties/${id}/similar`);
  return res.data;
}

export default async function PropertyPage({ params }: { params: { id: string } }) {
  const [property, similar] = await Promise.all([
    fetchProperty(params.id),
    fetchSimilar(params.id),
  ]);

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <Link href="/search" className="text-xs text-slate-400 hover:text-white">
          ← Back to search
        </Link>
        {property.imageUrls?.[0] ? (
          <div className="space-y-2">
            <img
              src={property.imageUrls[0]}
              alt={property.title}
              className="h-72 w-full rounded-lg object-cover"
            />
            {property.imageUrls.length > 1 ? (
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {property.imageUrls.slice(1, 5).map((url, idx) => (
                  <img
                    key={`${property.id}-img-${idx}`}
                    src={url}
                    alt={`${property.title} view ${idx + 2}`}
                    className="h-24 w-full rounded-md object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        <h1 className="text-2xl font-semibold">{property.title}</h1>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          <span className="text-emerald-400 font-semibold">
            ₹{Number(property.price).toLocaleString()}
          </span>
          <span>{property.bhk} BHK</span>
          <span>
            {[property.locality, property.city].filter(Boolean).join(', ')}
          </span>
        </div>
        <p className="text-sm text-slate-200 mt-4 whitespace-pre-wrap">
          {property.description}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Similar properties</h2>
        <div className="space-y-3">
          {similar.map((p) => (
            <Link
              key={p.id}
              href={`/property/${p.id}`}
              className="block rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium">{p.title}</h3>
                <div className="text-sm text-emerald-400 font-semibold">
                  ₹{Number(p.price).toLocaleString()}
                </div>
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {p.bhk} BHK · {[p.locality, p.city].filter(Boolean).join(', ')}
              </div>
            </Link>
          ))}
          {similar.length === 0 && (
            <p className="text-sm text-slate-400">
              No similar properties found yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

