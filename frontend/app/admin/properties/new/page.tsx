export default function NewPropertyPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="mt-6">
        <h1 className="text-xl font-semibold mb-1">New property</h1>
        <p className="text-sm text-slate-400">
          Admin-only: create a new listing with location and images.
        </p>
      </div>
      <form className="space-y-4">
        <div className="space-y-1">
          <label className="block text-xs text-slate-400">Title</label>
          <input
            type="text"
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-slate-400">Description</label>
          <textarea
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm h-32"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Price</label>
            <input
              type="number"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">BHK</label>
            <input
              type="number"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Area (sqft)</label>
            <input
              type="number"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">City</label>
            <input
              type="text"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Locality</label>
            <input
              type="text"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Latitude</label>
            <input
              type="number"
              step="0.000001"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Longitude</label>
            <input
              type="number"
              step="0.000001"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs text-slate-400">Images</label>
            <input
              type="file"
              multiple
              className="w-full text-xs text-slate-300"
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm px-4 py-2"
        >
          Create property
        </button>
      </form>
    </div>
  );
}

