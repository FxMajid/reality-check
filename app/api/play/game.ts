import { pic } from "./cards.ts";
type Team = {
  name: string;
  key: string;
  points: number;
  correct: number;
  pick: number;
  bonus: number;
};
type Phase = "lobby" | "play" | "review" | "rank" | "end";
export type Room = {
  owner: string;
  teams: Team[];
  phase: Phase;
  deck: number[][];
  idx: number;
  start: number;
  sec: number;
  mode: string;
};
function mix<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function deck(n: number) {
  const m = n === 6 ? 1 : n === 12 ? 3 : 5;
  const rows = [
    [0, 10, 12, 6, 9],
    [11, 3, 13, 2, 14],
    [16, 17, 5, 4, 18],
  ];
  return [
    ...rows.flatMap((row) =>
      mix(row)
        .slice(0, m)
        .map((i) => [i]),
    ),
    ...mix([
      [1, 19],
      [8, 21],
      [7, 20],
    ]).map((r) => mix(r)),
  ];
}
const clean = (s: unknown) =>
  typeof s === "string"
    ? s
        .trim()
        .replace(/[\u0000-\u001f\u202a-\u202e]/g, "")
        .slice(0, 18)
    : "";
export function create(data: any, key: string): Room {
  const names = data.names;
  if (
    !Array.isArray(names) ||
    names.length < 2 ||
    names.length > 8 ||
    names.some((n) => !clean(n)) ||
    new Set(names.map((n) => clean(n).toLowerCase())).size !== names.length
  )
    throw Error("Isi 2–8 nama tim yang berbeda.");
  return {
    owner: key,
    teams: names.map((n) => ({
      name: clean(n),
      key: "",
      points: 0,
      correct: 0,
      pick: -1,
      bonus: 0,
    })),
    phase: "lobby",
    deck: deck(data.size),
    idx: 0,
    start: 0,
    sec: [15, 30, 45, 60].includes(data.sec) ? data.sec : 30,
    mode: data.mode === "local" ? "local" : "live",
  };
}
const solution = (r: Room) => {
  const pics = r.deck[r.idx];
  return pics.length === 1
    ? Number(pics[0] >= 10)
    : pics.findIndex((i) => i >= 10);
};
export function view(r: Room, key: string, now: number) {
  const host = r.owner === key,
    me = r.teams.findIndex((t) => t.key === key),
    show = r.phase === "review" || r.phase === "rank" || r.phase === "end";
  const stage =
    r.idx >= r.deck.length - 3
      ? "Final"
      : ["Pemanasan", "Makin teliti", "Tantangan"][
          Math.floor(r.idx / ((r.deck.length - 3) / 3))
        ];
  return {
    host,
    me,
    stage,
    phase: r.phase,
    size: r.deck.length,
    idx: r.idx,
    sec: r.sec,
    mode: r.mode,
    now,
    start: r.start,
    solution: show ? solution(r) : -1,
    pics: r.phase === "lobby" ? [] : r.deck[r.idx].map((i) => pic(i, show)),
    teams: r.teams.map(
      ({ name, key: token, points, correct, pick, bonus }, i) => ({
        name,
        ready: !!token,
        points,
        correct,
        pick: show || i === me || (host && r.mode === "local") ? pick : -1,
        answered: pick !== -1,
        bonus: show ? bonus : 0,
      }),
    ),
  };
}
export function action(r: Room, key: string, d: any, now: number) {
  const me = r.teams.findIndex((t) => t.key === key),
    host = r.owner === key;
  const team = Number.isInteger(d.team) ? r.teams[d.team] : null;
  if (
    d.op === "join" &&
    r.mode === "live" &&
    !host &&
    r.phase === "lobby" &&
    team &&
    !team.key &&
    me === -1
  ) {
    team.key = key;
    return;
  }
  if (d.op === "leave" && me >= 0 && r.phase === "lobby") {
    r.teams[me].key = "";
    return;
  }
  if (!host && me < 0)
    throw Error("Tim tidak tersedia. Cek kembali kode dan tim pilihanmu.");
  if (host && d.op === "unseat" && r.phase === "lobby" && team) {
    team.key = "";
    return;
  }
  if (
    d.op === "vote" &&
    r.phase === "play" &&
    d.idx === r.idx &&
    [0, 1].includes(d.pick)
  ) {
    const local = host && r.mode === "local",
      t = local ? team : r.teams[me];
    if (
      !t ||
      (!local &&
        (t.pick !== -1 || now > r.start + r.sec * 1000 || now < r.start))
    )
      throw Error("Waktu habis atau jawaban sudah terkunci.");
    t.pick = d.pick;
    t.bonus = local
      ? 0
      : Math.max(0, Math.round(300 * (1 - (now - r.start) / (r.sec * 1000))));
    return;
  }
  if (!host) throw Error("Hanya pemandu yang dapat mengatur permainan.");
  if (d.op === "reset" && r.phase === "end") {
    r.phase = "lobby";
    r.deck = deck(r.deck.length);
    r.idx = 0;
    r.start = 0;
    for (const t of r.teams) {
      t.points = t.correct = t.bonus = 0;
      t.pick = -1;
    }
    return;
  }
  if (d.idx !== r.idx) throw Error("Soal telah berganti.");
  if (
    (d.op === "start" && r.phase === "lobby") ||
    (d.op === "next" && r.phase === "rank")
  ) {
    if (r.phase === "lobby" && r.mode === "live" && r.teams.some((t) => !t.key))
      throw Error("Tunggu semua tim masuk.");
    if (r.phase === "rank") r.idx++;
    r.phase = "play";
    r.start = now + 3000;
    for (const t of r.teams) {
      t.pick = -1;
      t.bonus = 0;
    }
    return;
  }
  if (d.op === "show" && r.phase === "play" && now >= r.start) {
    if (
      r.mode === "live" &&
      now < r.start + r.sec * 1000 &&
      r.teams.some((t) => t.pick < 0)
    )
      throw Error("Masih ada tim yang menjawab.");
    r.phase = "review";
    for (const t of r.teams) {
      if (t.pick === solution(r)) {
        t.correct++;
        t.bonus += 700;
        t.points += t.bonus;
      } else t.bonus = 0;
    }
    return;
  }
  if (d.op === "rank" && r.phase === "review") {
    r.phase = r.idx === r.deck.length - 1 ? "end" : "rank";
    return;
  }
  throw Error("Aksi tidak tersedia saat ini.");
}
