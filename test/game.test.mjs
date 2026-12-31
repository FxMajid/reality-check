import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { action, create, view } from "../app/api/play/game.ts";

const names = ["Kilat", "Roket", "Bintang", "Api"];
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
        keys.forEach((key, team) => {
          const vote = () =>
            action(
              room,
              mode === "local" ? "host" : key,
              { op: "vote", team, pick: team % 2, idx },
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
        assert.throws(() => host("show", now));
        host("rank", now + 100);
        if (idx < size - 1) host("next", now + 200);
      }
      assert.equal(room.phase, "end");
      assert.equal(
        room.teams.reduce((sum, t) => sum + t.points, 0),
        size * 2 * (mode === "local" ? 700 : 990),
      );
      host("reset", room.start + 9999);
      assert.equal(room.phase, "lobby");
      assert.ok(room.teams.every((t) => t.points === 0));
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
