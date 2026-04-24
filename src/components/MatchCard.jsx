import useMatchStore from "../store/matchStore";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(timeStr) {
  if (!timeStr) return "—";
  const [h, m] = timeStr.split(":");
  return `${h}h${m}`;
}

export default function MatchCard({ match }) {
  const fetchMatchDetail = useMatchStore((s) => s.fetchMatchDetail);

  const homeScore = match.intHomeScore ?? "–";
  const awayScore = match.intAwayScore ?? "–";
  const isFinished = match.strStatus === "Match Finished";

  return (
    <article
      onClick={() => fetchMatchDetail(match.idEvent)}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-white/10 shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400 opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* League badge + status */}
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div className="flex items-center gap-2">
          {match.strLeagueBadge && (
            <img
              src={match.strLeagueBadge}
              alt="CAN"
              className="w-7 h-7 object-contain"
            />
          )}
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            Quart de Finale
          </span>
        </div>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            isFinished
              ? "bg-emerald-500/20 text-emerald-300"
              : "bg-amber-500/20 text-amber-300"
          }`}
        >
          {isFinished ? "Terminé" : match.strStatus || "—"}
        </span>
      </div>

      {/* Match thumbnail */}
      {match.strThumb && (
        <div className="relative mx-6 mb-4 rounded-xl overflow-hidden h-36">
          <img
            src={match.strThumb}
            alt={match.strEvent}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
        </div>
      )}

      {/* Teams & Score */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Home Team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <img
            src={match.strHomeTeamBadge}
            alt={match.strHomeTeam}
            className="w-14 h-14 object-contain drop-shadow-lg"
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <span className="text-sm font-bold text-white text-center leading-tight">
            {match.strHomeTeam}
          </span>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center px-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-black text-white tabular-nums">{homeScore}</span>
            <span className="text-2xl font-thin text-white/40">–</span>
            <span className="text-4xl font-black text-white tabular-nums">{awayScore}</span>
          </div>
          <div className="mt-1 text-xs text-white/40 font-medium">Score final</div>
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <img
            src={match.strAwayTeamBadge}
            alt={match.strAwayTeam}
            className="w-14 h-14 object-contain drop-shadow-lg"
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <span className="text-sm font-bold text-white text-center leading-tight">
            {match.strAwayTeam}
          </span>
        </div>
      </div>

      {/* Match info */}
      <div className="border-t border-white/5 mx-6 mt-1 mb-4 pt-4 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-xs text-white/50">
          <svg className="w-3.5 h-3.5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="capitalize">{formatDate(match.dateEvent)} · {formatTime(match.strTime)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/50">
          <svg className="w-3.5 h-3.5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{match.strVenue}, {match.strCity}</span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-5">
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300 transition-colors">
          <span>Voir les détails</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </article>
  );
}
