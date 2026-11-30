// ─── Local Leaderboard ────────────────────────────────────────────────────────
// Stores top-10 endless mode scores in localStorage.
// Entry shape: { name: string, score: number, date: string }

const KEY      = 'chiralLeaderboard';
const MAX_SIZE = 10;

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch { return []; }
}

export function isLeaderboardScore(score) {
  if (score <= 0) return false;
  const board = getLeaderboard();
  if (board.length < MAX_SIZE) return true;
  return score > board[board.length - 1].score;
}

export function submitScore(name, score) {
  const board = getLeaderboard();
  const trimmed = (name || 'ANONYMOUS').substring(0, 18).toUpperCase().trim() || 'ANONYMOUS';
  board.push({
    name: trimmed,
    score,
    date: new Date().toISOString().substring(0, 10),
  });
  board.sort((a, b) => b.score - a.score);
  const trimmed_board = board.slice(0, MAX_SIZE);
  localStorage.setItem(KEY, JSON.stringify(trimmed_board));
  return trimmed_board;
}

export function clearLeaderboard() {
  localStorage.removeItem(KEY);
}
