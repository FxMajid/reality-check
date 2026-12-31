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
