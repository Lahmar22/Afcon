import { useEffect } from "react";
import useMatchStore from "../store/matchStore";
import MatchCard from "../components/MatchCard";
import MatchDetail from "../components/MatchDetail";
import Pagination from "../components/Pagination";

export default function QuarterFinals() {
  const {
    loading,
    error,
    matches,
    selectedMatch,
    detailLoading,
    fetchMatches,
    getPaginatedMatches,
    getTotalPages,
    currentPage,
  } = useMatchStore();

  useEffect(() => {
    fetchMatches();
  }, []);

  const paginatedMatches = getPaginatedMatches();
  const totalPages = getTotalPages();

  return (
    <div className="min-h-screen bg-[#090e1a]">
      {/* ── Hero Header ── */}
      <header className="relative overflow-hidden border-b border-white/5">
        {/* Ambient glow blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -top-20 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 pt-14 pb-12 text-center">
          {/* CAN badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="text-lg">🏆</span>
            <span className="text-xs font-bold text-white/70 uppercase tracking-widest">
              African Cup of Nations · Maroc 2025
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Quarts de{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Finale
            </span>
          </h1>

          <p className="text-white/40 text-sm max-w-md mx-auto">
            Les 4 confrontations décisives qui ont déterminé les finalistes de la CAN 2025
          </p>

          {/* Stats strip */}
          {!loading && matches.length > 0 && (
            <div className="flex items-center justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="text-2xl font-black text-emerald-400">{matches.length}</div>
                <div className="text-xs text-white/30 mt-0.5">Matchs</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-black text-amber-400">
                  {matches.reduce((acc, m) => acc + (parseInt(m.intHomeScore) || 0) + (parseInt(m.intAwayScore) || 0), 0)}
                </div>
                <div className="text-xs text-white/30 mt-0.5">Buts marqués</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-black text-white">{totalPages}</div>
                <div className="text-xs text-white/30 mt-0.5">Pages</div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-5xl mx-auto px-4 py-12">

        {/* Detail view (overlay-style scroll) */}
        {(selectedMatch || detailLoading) && (
          <MatchDetail />
        )}

        {/* List view */}
        {!selectedMatch && !detailLoading && (
          <>
            {/* Loading */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <div className="w-14 h-14 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                <p className="text-white/40 text-sm">Chargement des matchs...</p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="max-w-md mx-auto text-center py-24">
                <div className="text-5xl mb-4">⚠️</div>
                <h2 className="text-white font-bold text-lg mb-2">Erreur de chargement</h2>
                <p className="text-white/40 text-sm mb-6">{error}</p>
                <button
                  onClick={fetchMatches}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 transition-colors"
                >
                  Réessayer
                </button>
              </div>
            )}

            {/* Empty state */}
            {!loading && !error && matches.length === 0 && (
              <div className="text-center py-32">
                <div className="text-5xl mb-4">🔍</div>
                <h2 className="text-white font-bold text-lg mb-2">Aucun match trouvé</h2>
                <p className="text-white/40 text-sm">
                  Les matchs de quarts de finale ne sont pas encore disponibles.
                </p>
              </div>
            )}

            {/* Match cards */}
            {!loading && !error && paginatedMatches.length > 0 && (
              <>
                {/* Page indicator */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-sm font-bold text-white/40 uppercase tracking-wider">
                    Page {currentPage} sur {totalPages}
                  </h2>
                  <span className="text-xs text-white/25">
                    {paginatedMatches.length} match{paginatedMatches.length > 1 ? "s" : ""} affichés
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {paginatedMatches.map((match) => (
                    <MatchCard key={match.idEvent} match={match} />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination />
              </>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-xs text-white/20">
          Données fournies par{" "}
          <a
            href="https://www.thesportsdb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-500/60 hover:text-emerald-400 transition-colors"
          >
            TheSportsDB
          </a>{" "}
          · CAN 2025 · Maroc
        </p>
      </footer>
    </div>
  );
}
