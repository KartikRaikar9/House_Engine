export default function RegisterPage() {
  return (
    <div className="max-w-sm mx-auto mt-10 space-y-6">
      <div>
        <h1 className="text-xl font-semibold mb-1">Create account</h1>
        <p className="text-sm text-slate-400">
          Save favourites and manage your listings.
        </p>
      </div>
      <form className="space-y-4">
        <div className="space-y-1">
          <label className="block text-xs text-slate-400">Name</label>
          <input
            type="text"
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-slate-400">Email</label>
          <input
            type="email"
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-slate-400">Password</label>
          <input
            type="password"
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm px-4 py-2"
        >
          Create account
        </button>
      </form>
    </div>
  );
}

