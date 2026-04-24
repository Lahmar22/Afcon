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

function StatRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-white/50">{label}</span>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  );
}

export default function MatchDetail() {
  const { selectedMatch: match, detailLoading, clearSelectedMatch } = useMatchStore();

  if (detailLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
        <p className="text-white/50 text-sm">Chargement des détails...</p>
      </div>
    );
  }

  if (!match) return null;

  const homeScore = match.intHomeScore ?? "–";
  const awayScore = match.intAwayScore ?? "–";
  const isFinished = match.strStatus === "Match Finished";

  // Extract YouTube embed ID
  const ytUrl = match.strVideo || "";
  const ytMatch = ytUrl.match(/(?:v=|youtu\.be\/)([^&?/]+)/);
  const ytId = ytMatch ? ytMatch[1] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 pb-16 animate-fadeIn">
      {/* Back button */}
      <button
        onClick={clearSelectedMatch}
        className="flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-emerald-400 transition-colors mb-8 group"
      >
        <svg
          className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Retour aux quarts de finale
      </button>

      {/* Header card */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl mb-6">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400" />

        {/* Thumbnail */}
        {match.strThumb && (
          <div className="relative h-48 w-full">
            <img
              src={match.strThumb}
              alt={match.strEvent}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
          </div>
        )}

        {/* Badge + Round */}
        <div className="flex items-center justify-between px-6 pt-5">
          <div className="flex items-center gap-2">
            {match.strLeagueBadge && (
              <img src={match.strLeagueBadge} alt="CAN" className="w-7 h-7 object-contain" />
            )}
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              CAN 2025 · Quart de Finale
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

        {/* Teams & score */}
        <div className="flex items-center justify-between px-8 py-8">
          <div className="flex flex-col items-center gap-3 flex-1">
            <img
              src={match.strHomeTeamBadge}
              alt={match.strHomeTeam}
              className="w-20 h-20 object-contain drop-shadow-lg"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <span className="text-base font-extrabold text-white text-center">{match.strHomeTeam}</span>
            <span className="text-xs text-white/40">Domicile</span>
          </div>

          <div className="flex flex-col items-center px-6">
            <div className="text-5xl font-black text-white tabular-nums flex items-center gap-4">
              <span className={homeScore > awayScore ? "text-emerald-400" : ""}>{homeScore}</span>
              <span className="text-white/20 text-3xl font-thin">–</span>
              <span className={awayScore > homeScore ? "text-emerald-400" : ""}>{awayScore}</span>
            </div>
            <div className="mt-2 text-xs text-white/40 font-medium">Score final</div>
          </div>

          <div className="flex flex-col items-center gap-3 flex-1">
            <img
              src={match.strAwayTeamBadge}
              alt={match.strAwayTeam}
              className="w-20 h-20 object-contain drop-shadow-lg"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <span className="text-base font-extrabold text-white text-center">{match.strAwayTeam}</span>
            <span className="text-xs text-white/40">Extérieur</span>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Match Info */}
        <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-5">
          <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-4">
            Informations du match
          </h3>
          <div className="space-y-0">
            <StatRow label="Date" value={formatDate(match.dateEvent)} />
            <StatRow label="Heure" value={formatTime(match.strTime)} />
            <StatRow label="Stade" value={match.strVenue} />
            <StatRow label="Ville" value={match.strCity} />
            <StatRow label="Pays" value={match.strCountry} />
            {match.intSpectators && (
              <StatRow
                label="Spectateurs"
                value={parseInt(match.intSpectators).toLocaleString("fr-FR")}
              />
            )}
            {match.strOfficial && <StatRow label="Arbitre" value={match.strOfficial} />}
          </div>
        </div>

        {/* Man of the Match */}
        <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-5">
          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Homme du match
          </h3>
          {match.strBestPlayer ? (
            <div className="flex flex-col items-center justify-center h-24 gap-2">
              <span className="text-3xl">⭐</span>
              <span className="text-white font-bold text-lg text-center">{match.strBestPlayer}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-24 gap-2 text-center">
              <span className="text-4xl opacity-30">👤</span>
              <p className="text-white/40 text-sm">Non disponible</p>
              <p className="text-white/25 text-xs">L'API ne fournit pas cette information pour ce match</p>
            </div>
          )}
        </div>
      </div>

      {/* Additional stats from description */}
      {match.strDescriptionEN && match.strDescriptionEN.trim() !== "" && (
        <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-5 mb-6">
          <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
            Description
          </h3>
          <p className="text-sm text-white/60 leading-relaxed">{match.strDescriptionEN}</p>
        </div>
      )}

      {/* YouTube video */}
      {ytId && (
        <div className="rounded-2xl overflow-hidden border border-white/10 mb-6">
          <div className="px-5 py-4 bg-slate-900/80 border-b border-white/5">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.13C19.51 3.5 12 3.5 12 3.5s-7.51 0-9.38.56A3.02 3.02 0 00.5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 002.12 2.12C4.49 20.5 12 20.5 12 20.5s7.51 0 9.38-.57a3.02 3.02 0 002.12-2.12C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
              </svg>
              Résumé vidéo
            </h3>
          </div>
          <div className="relative aspect-video bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${ytId}`}
              title={match.strEvent}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      )}

      {/* Cartons / Buteurs note */}
      <div className="rounded-2xl bg-slate-900/60 border border-white/5 p-5">
        <h3 className="text-xs font-bold text-white/30 uppercase tracking-wider mb-3">
          Statistiques détaillées
        </h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { label: "Buteurs", icon: "⚽" },
            { label: "Cartons jaunes", icon: "🟨" },
            { label: "Cartons rouges", icon: "🟥" },
          ].map(({ label, icon }) => (
            <div key={label} className="bg-white/3 rounded-xl p-3">
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-xs text-white/30">{label}</div>
              <div className="text-xs text-white/20 mt-1">Non disponible</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-white/20 text-center mt-4">
          Ces statistiques ne sont pas fournies par le plan gratuit de l'API TheSportsDB.
        </p>
      </div>
    </div>
  );
}
