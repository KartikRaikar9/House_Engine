import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="mt-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-3">
          Find your next home with geo-aware intelligence.
        </h1>
        <p className="text-slate-300 max-w-2xl">
          AeroAbode combines geo-spatial search, full-text ranking, and AI-powered
          semantic similarity to surface the most relevant properties for your lifestyle.
        </p>
      </section>

      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold">Quick search</h2>
        <form
          className="grid gap-3 md:grid-cols-4"
          action="/search"
          method="get"
        >
          <input
            name="q"
            placeholder="Keyword, city, or locality"
            className="col-span-2 rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
          <input
            name="min_price"
            type="number"
            placeholder="Min price"
            className="rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
          <input
            name="max_price"
            type="number"
            placeholder="Max price"
            className="rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="col-span-2 md:col-span-1 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm px-4 py-2"
          >
            Search properties
          </button>
        </form>
      </section>

      <section className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-1">Explore the engine</h2>
          <p className="text-slate-400 text-sm">
            Jump directly into the search experience or sign in to save favourites.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/search"
            className="rounded-md border border-slate-700 px-4 py-2 text-sm hover:border-emerald-400"
          >
            Open search
          </Link>
          <Link
            href="/auth/register"
            className="rounded-md bg-slate-800 hover:bg-slate-700 px-4 py-2 text-sm"
          >
            Create account
          </Link>
        </div>
      </section>
    </div>
  );
}

