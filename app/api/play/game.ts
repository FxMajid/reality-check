import { isAI, pic } from "./cards.ts";
type Team = {
  name: string;
  key: string;
  points: number;
  correct: number;
  pick: number;
  bonus: number;
  streak?: number;
  reaction?: { emoji: string; at: number; count: number };
};
type Phase = "lobby" | "play" | "review" | "rank" | "end";
export type Room = {
  owner: string;
  teams: Team[];
  phase: Phase;
  deck: number[][];
  level?: "mixed" | Level;
  regularSize?: number;
  contenders?: number[];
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
// IDs must remain stable for rooms created before a bank update.
export const tiers = {
  easy: [
    0, 1, 4, 6, 9, 24, 29, 31, 34, 36, 37, 42, 46, 51, 56, 60, 61, 10, 12, 14,
    15, 19, 20, 73, 74, 76, 77, 78, 81, 92, 93, 94, 95,
  ],
  medium: [
    2, 3, 5, 7, 8, 23, 26, 28, 32, 33, 40, 43, 45, 48, 50, 52, 53, 11, 13, 16,
    17, 18, 21, 22, 64, 67, 69, 79, 80, 96, 97, 98, 99,
  ],
  hard: [
    25, 27, 30, 35, 38, 39, 41, 44, 47, 49, 54, 55, 57, 58, 59, 62, 63, 65, 66,
    68, 70, 71, 72, 75, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91,
  ],
};
type Level = keyof typeof tiers;
const levels: Level[] = ["easy", "medium", "hard"];
const titles = { easy: "Mudah", medium: "Sedang", hard: "Sulit" };
export const pairs = [
  [1, 19],
  [7, 20],
  [8, 21],
  [3, 22],
  [23, 64],
  [24, 65],
  [25, 66],
  [26, 67],
  [27, 68],
  [28, 69],
  [29, 70],
  [30, 71],
  [31, 73],
  [32, 74],
  [33, 75],
  [35, 77],
  [36, 78],
  [37, 79],
  [39, 81],
  [40, 82],
  [41, 83],
  [42, 84],
  [43, 85],
  [44, 86],
  [45, 87],
  [46, 88],
  [47, 89],
  [48, 90],
  [49, 91],
  [50, 92],
  [51, 95],
  [52, 96],
  [53, 97],
  [54, 98],
  [55, 99],
];
const partner = new Map<number, number>();
for (const [a, b] of pairs) {
  partner.set(a, b);
  partner.set(b, a);
}
function deck(n: number, level: Room["level"], previous: number[][] = []) {
  const perTier = n === 6 ? 1 : n === 12 ? 3 : 5;
  const recent = new Set(previous.flat());
  const used = new Set<number>();
  const questions: number[][] = [];
  const fixed = level && level !== "mixed" ? level : undefined;
  // Keep a difference of one across the odd number of solo rounds.
  // Vary which of the three blocks gets the extra AI image.
  const majority = Math.random() < 0.5;
  const extra = mix([majority, majority, !majority]);
  for (const step of levels) {
    const pool = tiers[fixed ?? step];
    const block: number[][] = [];
    const majorityAI = extra.pop();
    for (let i = 0; i < perTier; i++) {
      const wantAI = i % 2 === 0 ? majorityAI : !majorityAI;
      const candidates = pool.filter(
        (id) => !used.has(id) && isAI(id) === wantAI,
      );
      const cost = (id: number) =>
        Number(recent.has(id)) * 2 + Number(used.has(partner.get(id) ?? -1));
      const id = mix(candidates).sort((a, b) => cost(a) - cost(b))[0];
      block.push([id]);
      used.add(id);
    }
    questions.push(...mix(block));
  }
  // Reserve the active tier for the next play in long fixed-level games.
  // All pair IDs are disjoint. Three fresh pairs always fit in the bank.
  const finalPairs = mix(
    pairs.filter((pair) =>
      pair.every(
        (id) =>
          !used.has(id) &&
          !recent.has(id) &&
          !(fixed && perTier === 5 && tiers[fixed].includes(id)),
      ),
    ),
  ).slice(0, 3);
  if (finalPairs.length < 3) {
    // Extra rounds may leave too few fresh pairs outside a fixed tier.
    for (const pair of mix([...pairs])) {
      if (
        finalPairs.includes(pair) ||
        pair.some((id) => used.has(id) || recent.has(id))
      )
        continue;
      finalPairs.push(pair);
      if (finalPairs.length === 3) break;
    }
  }
  return [...questions, ...finalPairs.map((pair) => mix([...pair]))];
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
  const level: Room["level"] = levels.includes(data.level)
    ? data.level
    : "mixed";
  const questions = deck(data.size, level);
  return {
    level,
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
    deck: questions,
    regularSize: questions.length,
    idx: 0,
    start: 0,
    sec: [15, 30, 45, 60].includes(data.sec) ? data.sec : 30,
    mode: data.mode === "local" ? "local" : "live",
  };
}
const solution = (r: Room) => {
  const pics = r.deck[r.idx];
  return pics.length === 1 ? Number(isAI(pics[0])) : pics.findIndex(isAI);
};
// Rooms created before competition scoring keep the old rules until a rematch.
const sizeOf = (r: Room) => r.regularSize ?? r.deck.length;
const tieRound = (r: Room) => Math.max(0, r.idx + 1 - sizeOf(r));
const eligible = (r: Room, i: number) =>
  !r.contenders || r.contenders.includes(i);
const multiplier = (r: Room) =>
  r.regularSize && !tieRound(r) && (r.idx + 1) % 6 === 0 ? 2 : 1;
const tieLimit = 5;
const streakReward = (streak: number) =>
  streak > 0 && streak % 3 === 0 ? 300 : 0;
function finalists(r: Room) {
  if (!r.regularSize || r.idx + 1 < r.regularSize || tieRound(r) >= tieLimit)
    return [];
  const best = Math.max(...r.teams.map((t) => t.points));
  const leaders = r.teams.flatMap((t, i) => (t.points === best ? [i] : []));
  return leaders.length > 1 ? leaders : [];
}
function extraPair(r: Room) {
  const seen = new Set(r.deck.flat());
  const fixed = r.level && r.level !== "mixed" ? r.level : undefined;
  const available = mix(
    pairs.filter((pair) => pair.every((id) => !seen.has(id))),
  );
  // Save the selected tier for the next match when possible.
  const pair = fixed
    ? available.find((pair) => pair.every((id) => !tiers[fixed].includes(id)))
    : undefined;
  return mix([...(pair ?? available[0])]);
}
const emojis = ["😂", "🔥", "😱", "👏", "🤔", "😎"];
const maxReactions = 3;
const reactionGap = 3000;
// Allow a slow host poll to catch up. Only the latest emoji per team is shown.
const reactionWindow = 10000;

function reactionPad(r: Room, me: number, now: number) {
  if (
    r.mode !== "live" ||
    r.phase !== "play" ||
    me < 0 ||
    !eligible(r, me) ||
    r.teams[me].pick < 0 ||
    now < r.start ||
    now >= r.start + r.sec * 1000 ||
    !r.teams.some((t, i) => eligible(r, i) && t.pick < 0)
  )
    return null;
  const last = r.teams[me].reaction;
  return {
    emojis,
    remaining: maxReactions - (last?.count ?? 0),
    nextAt: last ? last.at + reactionGap : 0,
    last: last?.emoji,
  };
}

export function view(r: Room, key: string, now: number) {
  const host = r.owner === key,
    me = r.teams.findIndex((t) => t.key === key),
    show = r.phase === "review" || r.phase === "rank" || r.phase === "end";
  const current = r.deck[r.idx];
  const tier = levels.find((l) => tiers[l].includes(current[0]));
  const stage = current.length === 2 ? "Final A/B" : titles[tier ?? "medium"];
  return {
    host,
    me,
    reactionPad: reactionPad(r, me, now),
    // Each team has just one slot. Repeated reads reuse the same event ID.
    reactions:
      host &&
      r.mode === "live" &&
      r.phase === "play" &&
      now < r.start + r.sec * 1000
        ? r.teams.flatMap(({ reaction }, team) =>
            reaction && now < reaction.at + reactionWindow
              ? [{ team, emoji: reaction.emoji, at: reaction.at }]
              : [],
          )
        : [],
    stage: tieRound(r) ? "Sudden Death" : stage,
    competition: !!r.regularSize,
    multiplier: multiplier(r),
    tieRound: tieRound(r),
    tieLimit,
    nextTie: show ? finalists(r) : [],
    difficulty: r.level && r.level !== "mixed" ? titles[r.level] : "Bertahap",
    phase: r.phase,
    size: sizeOf(r),
    idx: r.idx,
    sec: r.sec,
    mode: r.mode,
    now,
    start: r.start,
    solution: show ? solution(r) : -1,
    pics: r.phase === "lobby" ? [] : r.deck[r.idx].map((i) => pic(i, show)),
    teams: r.teams.map(
      ({ name, key: token, points, correct, pick, bonus, streak = 0 }, i) => ({
        name,
        ready: !!token,
        eligible: eligible(r, i),
        streak,
        streakBonus: show && !tieRound(r) ? streakReward(streak) : 0,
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
  if (d.op === "react") {
    const pad = reactionPad(r, me, now);
    if (d.idx !== r.idx || !pad || !emojis.includes(d.emoji))
      throw Error("Tim hanya bisa mengirim reaksi saat menunggu tim lain.");
    if (!pad.remaining)
      throw Error("Tim sudah mengirim 3 reaksi untuk soal ini.");
    if (now < pad.nextAt)
      throw Error("Tunggu sebentar sebelum mengirim reaksi lagi.");
    r.teams[me].reaction = {
      emoji: d.emoji,
      at: now,
      count: maxReactions - pad.remaining + 1,
    };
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
    if (!eligible(r, local ? d.team : me))
      throw Error("Tim ini hanya menonton Sudden Death.");
    t.pick = d.pick;
    t.bonus =
      local || tieRound(r)
        ? 0
        : Math.max(0, Math.round(300 * (1 - (now - r.start) / (r.sec * 1000))));
    return;
  }
  if (!host) throw Error("Hanya pemandu yang dapat mengatur permainan.");
  if (d.op === "reset" && r.phase === "end") {
    r.phase = "lobby";
    r.deck = deck(sizeOf(r), r.level, r.deck);
    r.regularSize = r.deck.length;
    delete r.contenders;
    r.idx = 0;
    r.start = 0;
    for (const t of r.teams) {
      t.points = t.correct = t.bonus = t.streak = 0;
      delete t.reaction;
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
    if (r.phase === "rank") {
      if (r.idx + 1 >= sizeOf(r)) {
        const leaders = finalists(r);
        if (!leaders.length) throw Error("Aksi tidak tersedia saat ini.");
        r.contenders = leaders;
        r.deck.push(extraPair(r));
      }
      r.idx++;
    }
    r.phase = "play";
    r.start = now + 3000;
    for (const t of r.teams) {
      delete t.reaction;
      t.pick = -1;
      t.bonus = 0;
    }
    return;
  }
  if (d.op === "show" && r.phase === "play" && now >= r.start) {
    if (
      r.mode === "live" &&
      now < r.start + r.sec * 1000 &&
      r.teams.some((t, i) => eligible(r, i) && t.pick < 0)
    )
      throw Error("Masih ada tim yang menjawab.");
    r.phase = "review";
    const answer = solution(r);
    for (const [i, t] of r.teams.entries()) {
      delete t.reaction;
      if (!eligible(r, i)) continue;
      if (t.pick !== answer) {
        t.bonus = t.streak = 0;
        continue;
      }
      t.correct++;
      if (tieRound(r)) {
        t.bonus = 1;
      } else {
        t.streak = r.regularSize ? (t.streak ?? 0) + 1 : 0;
        const streakBonus = streakReward(t.streak);
        t.bonus = (700 + t.bonus) * multiplier(r) + streakBonus;
      }
      t.points += t.bonus;
    }
    return;
  }
  if (d.op === "rank" && r.phase === "review") {
    r.phase = r.idx + 1 >= sizeOf(r) && !finalists(r).length ? "end" : "rank";
    return;
  }
  throw Error("Aksi tidak tersedia saat ini.");
}
