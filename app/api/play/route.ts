import { env } from "cloudflare:workers";
import { action, create, view, type Room } from "./game";
const reply = (obj: object, status = 200) =>
  Response.json(obj, { status, headers: { "cache-control": "no-store" } });
export async function POST(req: Request) {
  const db = env.DB!;
  try {
    if (!req.headers.get("content-type")?.startsWith("application/json"))
      return reply({ error: "Format tidak sesuai." }, 400);
    const d = (await req.json()) as any,
      key = d.key;
    if (typeof key !== "string" || !/^[a-f0-9-]{36}$/.test(key))
      return reply({ error: "Muat ulang halaman ini." }, 400);
    let code = String(d.code || "");
    if (d.op === "create") {
      const r = create(d, key),
        now = Date.now();
      await db.prepare("DELETE FROM rooms WHERE expires<?").bind(now).run();
      for (let i = 0; i < 7; i++) {
        code = String(
          100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000),
        );
        const ins = await db
          .prepare(
            "INSERT OR IGNORE INTO rooms(code,state,revision,expires) VALUES(?,?,0,?)",
          )
          .bind(code, JSON.stringify(r), now + 86400000)
          .run();
        if (ins.meta.changes)
          return reply({ code, rev: 0, ...view(r, key, now) });
      }
      throw Error("Coba buat ruang lagi.");
    }
    if (!/^\d{6}$/.test(code))
      return reply({ error: "Kode harus 6 angka." }, 400);
    for (let i = 0; i < 12; i++) {
      const row = await db
        .prepare("SELECT state,revision FROM rooms WHERE code=? AND expires>?")
        .bind(code, Date.now())
        .first<{ state: string; revision: number }>();
      if (!row)
        return reply(
          {
            error: "Ruang tidak ditemukan atau sudah kedaluwarsa.",
            gone: true,
          },
          404,
        );
      const r = JSON.parse(row.state) as Room;
      const now = Date.now();
      let rev = row.revision;
      if (d.op !== "read") {
        action(r, key, d, now);
        const res = await db
          .prepare(
            "UPDATE rooms SET state=?, revision=revision+1 WHERE code=? AND revision=?",
          )
          .bind(JSON.stringify(r), code, rev)
          .run();
        if (!res.meta.changes) continue;
        rev++;
      }
      return reply({ code, rev, ...view(r, key, now) });
    }
    return reply({ error: "Ruang sibuk, coba lagi." }, 409);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    return reply(
      {
        error: /^(Isi |Tim |Waktu |Hanya |Tunggu |Soal |Masih |Aksi )/.test(msg)
          ? msg
          : "Tidak bisa memproses permintaan. Coba lagi.",
      },
      400,
    );
  }
}
