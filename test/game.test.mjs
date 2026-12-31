import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { action, create, view } from "../app/api/play/game.ts";

const names = ["Kilat", "Roket", "Bintang", "Api"];
function solution(room) {
  const q = room.deck[room.idx];
  return q.length === 1 ? Number(isAI(q[0])) : q.findIndex(isAI);
}
const keys = ["red", "blue", "green", "yellow"];

for (const mode of ["live", "local"]) {
  for (const size of [6, 12, 18]) {
    test(mode + " · " + size + " soal, empat tim, skor dan main ulang", () => {
      const room = create({ names, mode, size, sec: 30 }, "host");
      const host = (op, now) =>
        action(room, "host", { op, idx: room.idx }, now);
      if (mode === "live") {
        assert.throws(() => host("start", 0));
        keys.forEach((key, team) => action(room, key, { op: "join", team }, 0));
      }
      host("start", 0);
      for (let idx = 0; idx < size; idx++) {
        const now = room.start + 1000;
        const before = view(room, keys[0], now);
        assert.equal(before.idx, idx);
        assert.equal(before.solution, -1);
        assert.equal(before.pics.length, idx < size - 3 ? 1 : 2);
        for (const p of before.pics) {
          assert.ok(!p.text);
          assert.ok(existsSync("public" + p.url));
        }
        const right = solution(room);
        assert.equal(before.multiplier, (idx + 1) % 6 ? 1 : 2);
        keys.forEach((key, team) => {
          const vote = () =>
            action(
              room,
              mode === "local" ? "host" : key,
              {
                op: "vote",
                team,
                pick: team === 0 || team === 1 + (idx % 3) ? right : 1 - right,
                idx,
              },
              now,
            );
          vote();
          if (mode === "live") assert.throws(vote);
        });
        if (mode === "live") {
          assert.equal(view(room, keys[1], now).teams[0].pick, -1);
          assert.throws(() => action(room, keys[1], { op: "show", idx }, now));
        }
        host("show", now);
        const after = view(room, "host", now);
        assert.ok(after.pics.every((p) => p.text && p.title));
        assert.equal(after.teams.filter((t) => t.bonus > 0).length, 2);
        assert.equal(after.teams[0].streak, idx + 1);
        assert.equal(after.teams[0].streakBonus, (idx + 1) % 3 ? 0 : 300);
        assert.equal(
          after.teams[0].bonus,
          (mode === "local" ? 700 : 990) * before.multiplier +
            after.teams[0].streakBonus,
        );
        assert.throws(() => host("show", now));
        host("rank", now + 100);
        if (idx < size - 1) host("next", now + 200);
      }
      assert.equal(room.phase, "end");
      assert.equal(
        room.teams.reduce((sum, t) => sum + t.points, 0),
        (size + size / 6) * 2 * (mode === "local" ? 700 : 990) +
          (size / 3) * 300,
      );
      host("reset", room.start + 9999);
      assert.equal(room.phase, "lobby");
      assert.ok(room.teams.every((t) => t.points === 0 && t.streak === 0));
    });
  }
}

test("Tolak jawaban sebelum mulai dan setelah batas waktu", () => {
  const room = create({ names, mode: "live", size: 6, sec: 15 }, "host");
  keys.forEach((key, team) => action(room, key, { op: "join", team }, 0));
  action(room, "host", { op: "start", idx: 0 }, 0);
  for (const time of [room.start - 1, room.start + 15001]) {
    assert.throws(() =>
      action(room, keys[0], { op: "vote", idx: 0, pick: 1 }, time),
    );
  }
});

import { cards, isAI, pic } from "../app/api/play/cards.ts";
import { pairs, tiers } from "../app/api/play/game.ts";

test("100 gambar unik, semua bersumber dan memiliki petunjuk", () => {
  assert.equal(cards.length, 100);
  assert.equal(new Set(cards.map((c) => c.file)).size, 100);
  assert.equal(cards.filter((c) => c.link).length, 51);
  assert.deepEqual(
    Object.values(tiers)
      .flat()
      .sort((a, b) => a - b),
    cards.map((_, i) => i),
  );
  assert.equal(pairs.length, 35);
  assert.equal(new Set(pairs.flat()).size, 70);
  for (const [a, b] of pairs)
    assert.deepEqual([isAI(a), isAI(b)], [false, true]);
  cards.forEach((card, i) => {
    assert.ok(
      card.title &&
        card.text &&
        card.x > 0 &&
        card.x < 100 &&
        card.y > 0 &&
        card.y < 100,
    );
    assert.deepEqual(Object.keys(pic(i, false)), ["url"]);
    assert.ok(existsSync("public" + pic(i, false).url));
    if (!isAI(i)) {
      assert.ok(card.author);
      assert.match(
        card.link,
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
    }
  });
});

for (const level of ["mixed", "easy", "medium", "hard"]) {
  test("Rotasi, keseimbangan, dan final · " + level, () => {
    for (const size of [6, 12, 18]) {
      const r = create({ level, names, size }, "host");
      let recent = new Set();
      for (let i = 0; i < 100; i++) {
        const seen = new Set(r.deck.flat());
        assert.equal(r.deck.length, size);
        assert.equal(seen.size, size + 3);
        assert.ok([...seen].every((id) => !recent.has(id)));
        const singles = r.deck.slice(0, -3);
        const ai = singles.filter(([id]) => isAI(id)).length;
        assert.equal(Math.abs(ai * 2 - singles.length), 1);
        singles.forEach(([id], j) => {
          const k =
            level === "mixed"
              ? ["easy", "medium", "hard"][Math.floor((j * 3) / singles.length)]
              : level;
          assert.ok(tiers[k].includes(id));
        });
        for (const [a, b] of r.deck.slice(-3)) {
          assert.notEqual(isAI(a), isAI(b));
          assert.ok(pairs.some((p) => p.includes(a) && p.includes(b)));
        }
        recent = seen;
        r.phase = "end";
        action(r, "host", { op: "reset" }, i);
      }
    }
  });
}

test("Ruang lama tetap dapat dibuka dan diulang", () => {
  const r = create({ names, size: 6 }, "host");
  delete r.level;
  r.deck = [[10], [3], [17], [19, 1], [8, 21], [7, 20]];
  r.phase = "review";
  r.deck.forEach((_, i) => {
    r.idx = i;
    assert.equal(view(r, "host", 0).solution, [1, 0, 1, 0, 1, 1][i]);
  });
  r.phase = "end";
  action(r, "host", { op: "reset" }, 1);
  assert.equal(view(r, "host", 1).difficulty, "Bertahap");
});

function match(mode, size = 6) {
  const r = create({ names, mode, size, level: "hard", sec: 15 }, "host");
  if (mode === "live")
    keys.forEach((key, team) => action(r, key, { op: "join", team }, 0));
  const host = (op, delay = 0) =>
    action(r, "host", { op, idx: r.idx }, r.start + delay);
  const vote = (team, right, delay = 0) =>
    action(
      r,
      mode === "local" ? "host" : keys[team],
      {
        op: "vote",
        team,
        idx: r.idx,
        pick: right ? solution(r) : 1 - solution(r),
      },
      r.start + delay,
    );
  const read = () => view(r, keys[1], r.start);
  host("start");
  return { r, host, vote, read };
}

test("Salah dan kehabisan waktu memutus streak", () => {
  const { r, host, vote } = match("live");
  for (let i = 0; i < 3; i++) {
    vote(0, true);
    vote(1, i !== 2);
    if (i !== 2) vote(2, true);
    assert.throws(() => host("show"));
    host("show", 15000);
    host("rank");
    if (i < 2) host("next");
  }
  assert.deepEqual(
    r.teams.map((t) => t.streak),
    [3, 0, 0, 0],
  );
  assert.deepEqual(
    r.teams.map((t) => t.bonus),
    [1300, 0, 0, 0],
  );
});

for (const mode of ["live", "local"]) {
  test(
    mode + " · hanya pemimpin ikut Sudden Death, tanpa bonus kecepatan",
    () => {
      const { r, host, vote, read } = match(mode);
      for (let i = 0; i < 6; i++) {
        keys.forEach((_, j) => vote(j, j !== 1));
        host("show");
        host("rank");
        host("next");
      }
      const initial = r.teams[0].points;
      assert.equal(read().tieRound, 1);
      assert.equal(read().size, 6);
      assert.deepEqual(
        read().teams.map((t) => t.eligible),
        [true, false, true, true],
      );
      assert.equal(read().solution, -1);
      assert.throws(() => vote(1, true));
      vote(0, true);
      vote(2, false);
      if (mode === "live") assert.throws(() => host("show"));
      vote(3, true, 5000);
      host("show", 5000);
      assert.deepEqual(
        read().teams.map((t) => t.bonus),
        [1, 0, 0, 1],
      );
      assert.deepEqual(read().nextTie, [0, 3]);
      host("rank");
      host("next");
      assert.throws(() => vote(2, true));
      vote(0, false);
      vote(3, false);
      host("show");
      host("rank");
      assert.deepEqual(read().nextTie, [0, 3]);
      host("next");
      vote(3, true);
      vote(0, false);
      host("show");
      host("rank");
      assert.equal(r.phase, "end");
      assert.deepEqual(
        r.teams.map((t) => t.points),
        [initial + 1, 0, initial, initial + 2],
      );
      host("reset");
      assert.equal(r.deck.length, 6);
      assert.ok(
        read().teams.every((t) => t.eligible && !t.streak && !t.points),
      );
      if (mode === "live") assert.ok(read().teams.every((t) => t.ready));
    },
  );
}

test("Seri lima ronde tambahan, juara bersama dan pertandingan ulang", () => {
  const { r, host, vote, read } = match("local", 18);
  for (const level of ["hard", "easy", "medium", "mixed"]) {
    r.level = level;
    for (let round = 0; round < 20; round++) {
      for (let i = 0; i < 23; i++) {
        keys.forEach((_, j) => vote(j, true));
        host("show");
        host("rank");
        if (i < 22) host("next");
      }
      assert.equal(r.phase, "end");
      assert.equal(read().tieRound, 5);
      assert.equal(read().multiplier, 1);
      assert.deepEqual(read().nextTie, []);
      const seen = new Set(r.deck.flat());
      assert.equal(seen.size, 31);
      host("reset");
      assert.equal(r.deck.length, 18);
      assert.ok(r.deck.flat().every((id) => !seen.has(id)));
      host("start");
    }
    r.phase = "end";
    host("reset");
    host("start");
  }
});

const react = (r, key, emoji, delay = 0, idx = r.idx) =>
  action(r, key, { op: "react", idx, emoji }, r.start + delay);

test("Reaksi hanya untuk tim yang sudah menjawab dan hanya terlihat oleh pemandu", () => {
  const { r, vote } = match("live");
  const read = (key, delay = 0) => view(r, key, r.start + delay);
  assert.equal(read(keys[0]).reactionPad, null);
  for (const key of ["host", "guest", keys[0]])
    assert.throws(() => react(r, key, "🔥"));
  vote(0, true);
  assert.deepEqual(read(keys[0]).reactionPad.emojis, [
    "😂",
    "🔥",
    "😱",
    "👏",
    "🤔",
    "😎",
  ]);
  for (const bad of [null, 1, "😀", "🔥🔥", ["🔥"], "<script>"])
    assert.throws(() => react(r, keys[0], bad));
  assert.throws(() => react(r, keys[0], "🔥", 0, 1));
  assert.throws(() => react(r, keys[0], "🔥", -1));
  react(r, keys[0], "🔥");
  assert.deepEqual(read("host").reactions, [
    { team: 0, emoji: "🔥", at: r.start },
  ]);
  assert.deepEqual(read("host", 1000).reactions, read("host").reactions);
  assert.equal(read("host").teams[0].pick, -1);
  assert.deepEqual(read("host", 4500).reactions, read("host").reactions);
  assert.deepEqual(read("host", 10000).reactions, []);
  for (const key of [...keys, "guest"]) {
    assert.deepEqual(read(key).reactions, []);
    if (key !== keys[0]) assert.ok(!JSON.stringify(read(key)).includes("🔥"));
  }
  const local = match("local");
  local.vote(0, true);
  assert.throws(() => react(local.r, "host", "🔥"));
  assert.equal(local.read().reactionPad, null);
});

test("Jeda dan kuota per tim terpisah, tanpa perubahan skor, bersih saat ganti soal", () => {
  const { r, host, vote } = match("live");
  const read = (key, delay = 0) => view(r, key, r.start + delay);
  vote(0, true);
  vote(1, true);
  react(r, keys[0], "😂");
  react(r, keys[1], "👏");
  assert.equal(read("host").reactions.length, 2);
  assert.equal(read(keys[0]).reactionPad.nextAt, r.start + 3000);
  assert.throws(() => react(r, keys[0], "😱", 2999), /Tunggu/);
  react(r, keys[0], "😱", 3000);
  react(r, keys[0], "🤔", 6000);
  assert.deepEqual(
    read("host", 6000).reactions.map((e) => e.emoji),
    ["🤔", "👏"],
  );
  assert.equal(read(keys[0], 6000).reactionPad.remaining, 0);
  assert.throws(() => react(r, keys[0], "🔥", 9000), /3 reaksi/);
  assert.equal(read(keys[1], 9000).reactionPad.remaining, 2);
  react(r, keys[1], "😎", 9000);
  vote(2, false, 9000);
  vote(3, false, 9000);
  assert.throws(() => react(r, keys[2], "😱", 9000));
  assert.equal(read(keys[1], 9000).reactionPad, null);
  host("show", 9000);
  assert.deepEqual(
    r.teams.map((t) => t.points),
    [1000, 1000, 0, 0],
  );
  assert.ok(r.teams.every((t) => !t.reaction));
  assert.deepEqual(read("host", 9000).reactions, []);
  assert.throws(() => react(r, keys[1], "🔥", 9000));
  host("rank", 9000);
  host("next", 9000);
  vote(0, true);
  assert.equal(read(keys[0]).reactionPad.remaining, 3);
  assert.throws(() => react(r, keys[0], "👏", 0, 0));
});

test("Reaksi ditutup saat waktu habis dan penonton Sudden Death tidak bisa mengirim", () => {
  const { r, vote } = match("live");
  r.contenders = [0, 2];
  vote(0, true);
  assert.throws(() => react(r, keys[1], "😂"));
  react(r, keys[0], "👏", 14999);
  assert.equal(view(r, keys[0], r.start + 15000).reactionPad, null);
  assert.deepEqual(view(r, "host", r.start + 15000).reactions, []);
  assert.throws(() => react(r, keys[0], "😂", 15000));
  const round = match("live");
  round.r.contenders = [1, 3];
  round.vote(1, true);
  round.vote(3, false);
  assert.equal(round.read().reactionPad, null);
  assert.throws(() => react(round.r, keys[1], "😂"));
});
