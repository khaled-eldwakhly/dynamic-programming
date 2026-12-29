import Link from "next/link";

const players = [
  {
    id: 1,
    number: 1,
    name: "Thibaut Courtois",
    position: "Goalkeeper",
    icon: "🧤",
  },
  { id: 2, number: 4, name: "Dean Huijsen", position: "Defender", icon: "🛡️" },
  {
    id: 3,
    number: 5,
    name: "Jude Bellingham",
    position: "Midfielder",
    icon: "🎯",
  },
  { id: 4, number: 10, name: "Kylian Mbappé", position: "Forward", icon: "⚡" },
];

export default function Players() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-stone-950 via-stone-900 to-stone-700 p-8 text-white shadow-2xl">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-400/20 blur-2xl" />

      <div className="relative">
        <Link
          href="/"
          className="text-stone-200 transition hover:text-amber-300"
        >
          ← Home
        </Link>

        <h1 className="my-6 text-center text-4xl font-extrabold text-amber-300">
          Players
        </h1>

        <ul className="grid gap-4 sm:grid-cols-2">
          {players.map((player) => (
            <li
              key={player.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-5 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:bg-white/20"
            >
              <span className="absolute right-3 top-1 text-6xl font-black text-white/10 transition group-hover:text-amber-400/30">
                {player.number}
              </span>
              <div className="text-3xl transition duration-300 group-hover:scale-110">
                {player.icon}
              </div>
              <h2 className="mt-3 text-xl font-semibold">{player.name}</h2>
              <p className="text-sm text-stone-200">{player.position}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
