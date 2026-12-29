import Link from "next/link";

const matches = [
  { id: 1, opponent: "Getafe", competition: "La Liga", date: "3 January 2027" },
  { id: 2, opponent: "CE Europa", competition: "Copa del Rey", date: "6 January 2027" },
  { id: 3, opponent: "Levante", competition: "La Liga", date: "9 January 2027" },
];

export default function Matches() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-stone-950 via-stone-900 to-stone-700 p-8 text-white shadow-2xl">
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-sky-400/20 blur-2xl" />

      <div className="relative">
        <Link href="/" className="text-stone-200 transition hover:text-amber-300">
          ← Home
        </Link>

        <h1 className="my-6 text-center text-4xl font-extrabold text-amber-300">
          Upcoming Matches
        </h1>

        <ul className="space-y-4">
          {matches.map((match) => (
            <li
              key={match.id}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 p-5 transition duration-300 hover:scale-105 hover:border-amber-400 hover:bg-white/20"
            >
              <div>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-stone-950">
                  {match.competition}
                </span>
                <p className="mt-3 text-lg font-semibold">⚽ Real Madrid vs {match.opponent}</p>
              </div>
              <span className="text-sm text-stone-200">{match.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}