import { create } from "zustand";

const API_BASE = "https://www.thesportsdb.com/api/v1/json/3";

const useMatchStore = create((set, get) => ({
  // All quarter-final matches
  matches: [],
  // Currently selected match for detail view
  selectedMatch: null,
  // Pagination
  currentPage: 1,
  matchesPerPage: 2,
  // Loading & error states
  loading: false,
  detailLoading: false,
  error: null,

  // Fetch all QF matches from the season endpoint and filter by round 5
  fetchMatches: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(
        `${API_BASE}/eventsseason.php?id=4496&s=2025`
      );
      if (!res.ok) throw new Error("Erreur réseau");
      const data = await res.json();

      const allEvents = data.events || [];
      let qfMatches = allEvents.filter(
        (e) =>
          e.intRound === "5" ||
          (e.strFilename || "").toLowerCase().includes("quarter") ||
          (e.strEvent || "").toLowerCase().includes("quart")
      );

      // If we found nothing with round 5, show the highest round available
      if (qfMatches.length === 0) {
        const maxRound = Math.max(...allEvents.map((e) => parseInt(e.intRound) || 0));
        qfMatches = allEvents.filter((e) => parseInt(e.intRound) === maxRound);
      }

      set({ matches: qfMatches, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // Fetch detail for a single match by ID
  fetchMatchDetail: async (eventId) => {
    set({ detailLoading: true, selectedMatch: null });
    try {
      const res = await fetch(`${API_BASE}/lookupevent.php?id=${eventId}`);
      if (!res.ok) throw new Error("Erreur réseau");
      const data = await res.json();
      set({ selectedMatch: data.events?.[0] || null, detailLoading: false });
    } catch (err) {
      set({ detailLoading: false, error: err.message });
    }
  },

  // Clear selected match (go back to list)
  clearSelectedMatch: () => set({ selectedMatch: null }),

  // Pagination
  setPage: (page) => set({ currentPage: page }),

  // Computed: paginated matches
  getPaginatedMatches: () => {
    const { matches, currentPage, matchesPerPage } = get();
    const start = (currentPage - 1) * matchesPerPage;
    return matches.slice(start, start + matchesPerPage);
  },

  getTotalPages: () => {
    const { matches, matchesPerPage } = get();
    return Math.ceil(matches.length / matchesPerPage);
  },
}));

export default useMatchStore;
