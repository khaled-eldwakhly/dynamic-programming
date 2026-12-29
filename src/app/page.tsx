import Link from "next/link";

const stats = [
  { value: "1902", label: "Founded" },
  { value: "15", label: "European Cups" },
  { value: "36", label: "La Liga Titles" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-stone-950 via-stone-900 to-stone-700 p-10 text-center text-white shadow-2xl">
      <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-amber-400/20 blur-2xl" />
      <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sky-400/20 blur-2xl" />

      <div className="relative">
        <div className="animate-bounce text-5xl">👑</div>

        <h1 className="mt-2 text-5xl font-extrabold text-amber-400">
          Real Madrid
        </h1>

        <p className="mt-4 leading-7 text-stone-100">
          A Spanish football club founded in 1902, based in Madrid and known for
          its record success in the European Cup.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/20"
            >
              <p className="text-2xl font-bold text-amber-300">{stat.value}</p>
              <p className="text-xs text-stone-200">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/players"
            className="rounded-full bg-amber-400 px-7 py-2 font-semibold text-stone-950 transition duration-300 hover:scale-110 hover:shadow-lg hover:shadow-amber-400/40"
          >
            Players
          </Link>
          <Link
            href="/matches"
            className="rounded-full border border-white/40 px-7 py-2 font-semibold transition duration-300 hover:scale-110 hover:bg-white hover:text-stone-950"
          >
            Matches
          </Link>
        </div>
      </div>
    </div>
  );
}
