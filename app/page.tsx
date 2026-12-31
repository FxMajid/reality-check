"use client";
import { useMusic, MusicControl } from "./music";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Camera,
  Smile,
  Sparkles,
  Expand,
  Shrink,
  CircleHelp,
  X,
  UsersRound,
  Play,
  Check,
  Crown,
  Copy,
  Trophy,
  Plus,
  Minus,
  Timer,
  LogOut,
  ZoomIn,
  Zap,
  Monitor,
  Smartphone,
  Gamepad2,
  Link2,
  RotateCcw,
  Star,
  Rocket,
  Heart,
  Flame,
  Moon,
  Ghost,
  Music2,
  Orbit,
} from "lucide-react";
import type { view } from "./api/play/game";
type State = ReturnType<typeof view> & { code: string; rev: number };
type Pic = State["pics"][number];
const defaults = [
  "Kilat",
  "Roket",
  "Bintang",
  "Api",
  "Bulan",
  "Orbit",
  "Hantu",
  "Nada",
];
const colors = [
  "#ffe03b",
  "#ff819d",
  "#68e6ff",
  "#ff9862",
  "#bfa0ff",
  "#65efc0",
  "#ffa6e3",
  "#95cf60",
];
const icons = [Zap, Rocket, Star, Flame, Moon, Orbit, Ghost, Music2];
function Team({ i }: { i: number }) {
  const Icon = icons[i];
  return (
    <span className="avatar" style={{ background: colors[i] }}>
      <Icon fill="currentColor" size={22} />
    </span>
  );
}
const reactionNames: Record<string, string> = {
  "😂": "Tertawa",
  "🔥": "Semangat",
  "😱": "Kaget",
  "👏": "Tepuk tangan",
  "🤔": "Berpikir",
  "😎": "Keren",
};
function ReactionPad({
  pad,
  time,
  busy,
  send,
}: {
  pad: NonNullable<State["reactionPad"]>;
  time: number;
  busy: boolean;
  send: (emoji: string) => void;
}) {
  const wait = Math.max(0, Math.ceil((pad.nextAt - time) / 1000));
  return (
    <div className="reaction-pad" role="group" aria-label="Reaksi langsung">
      <div className="split">
        <b>Kirim reaksi</b>
        <small role="status">
          {!pad.remaining
            ? "Batas tercapai"
            : busy
              ? "Mengirim…"
              : wait
                ? pad.last + " terkirim · " + wait + " dtk"
                : "Sisa " + pad.remaining + " reaksi"}
        </small>
      </div>
      <div className="reaction-keys">
        {pad.emojis.map((emoji) => (
          <button
            key={emoji}
            type="button"
            aria-label={reactionNames[emoji]}
            title={reactionNames[emoji]}
            disabled={busy || wait > 0 || !pad.remaining}
            className={
              emoji === pad.last && (wait || !pad.remaining) ? "sent" : ""
            }
            onClick={() => send(emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
function ReactionStream({
  events,
  visible,
}: {
  events: State["reactions"];
  visible: boolean;
}) {
  return (
    <div
      className="reaction-stream"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {events.map(({ team, emoji, at }) => (
        <span
          className={"reaction-float " + (team % 2 ? "right" : "left")}
          key={team + "-" + at}
          style={
            {
              "--lane": Math.floor(team / 2),
              "--team": colors[team],
            } as CSSProperties
          }
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}
function Party({ end = false }: { end?: boolean }) {
  return (
    <div aria-hidden className={end ? "confetti" : "decor"}>
      {Array.from({ length: end ? 60 : 29 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37 + 4) % 100) + "%",
            top: ((i * 73 + 13) % 99) + "%",
            animationDelay: -(i % 12) * 0.38 + "s",
            backgroundColor: colors[i % 8],
            transform: "rotate(" + i * 137 + "deg)",
          }}
        />
      ))}
    </div>
  );
}
function Picture({
  p,
  mark = false,
  onZoom,
  label,
}: {
  p: Pic;
  mark?: boolean;
  onZoom: () => void;
  label?: string;
}) {
  return (
    <button
      className="pic"
      onClick={onZoom}
      aria-label={"Perbesar gambar " + (label || "")}
    >
      <img src={p.url} alt={"Gambar kuis " + (label || "")} />
      {label && <b>{label}</b>}
      {mark && (
        <i className="ring" style={{ left: p.x + "%", top: p.y + "%" }} />
      )}
      <span>
        <ZoomIn size={20} />
      </span>
    </button>
  );
}
function Credit({ p }: { p: Pic }) {
  return p.link ? (
    <small>
      Foto dipotong dari{" "}
      <a href={p.link} target="_blank" rel="noreferrer">
        © {p.author}
      </a>{" "}
      ·{" "}
      {p.license ? (
        <a
          href={"https://creativecommons.org/licenses/" + p.license + "/"}
          target="_blank"
          rel="noreferrer"
        >
          CC {p.license.replace("/", " ").toUpperCase()}
        </a>
      ) : (
        "Domain publik"
      )}
    </small>
  ) : (
    <small>Dibuat dengan OpenAI untuk kuis ini.</small>
  );
}
function Competition({ size }: { size: number }) {
  return (
    <div className="perks">
      <span>
        <Flame size={16} /> +300 tiap 3 benar beruntun
      </span>
      <span>
        <Zap size={16} /> 2× soal{" "}
        {[6, 12, 18].filter((n) => n <= size).join(", ")}
      </span>
      <span>
        <Trophy size={16} /> Sudden Death jika seri di puncak
      </span>
    </div>
  );
}
function Rules() {
  return (
    <>
      <h2>Cara main</h2>
      <div className="rules">
        <h3>1. Bentuk tim</h3>Untuk 8 orang, buat 4 tim berisi 2 orang. Pakai
        satu HP per tim. Pindai QR atau masukkan kode dari pemandu.
        <h3>2. Periksa gambarnya</h3>Ketuk gambar untuk memperbesar. Pilih Asli
        atau AI satu kali sebelum waktu habis. Pada tiga soal final, pilih
        gambar A atau B yang dibuat AI.
        <br />
        <b>Reaksi langsung</b> · Setelah menjawab dari HP, ketuk emoji saat
        menunggu tim lain. Reaksi melayang di layar pemandu. Setiap tim bisa
        mengirim hingga 3 reaksi per soal dengan jeda 3 detik.
        <h3>3. Kumpulkan poin</h3>Benar mendapat 700 poin, ditambah hingga 300
        poin untuk kecepatan di mode HP. Salah atau kosong bernilai 0.
        <h3>4. Kejar bonus</h3>
        <b>Win Streak</b> memberi +300 setiap 3 jawaban benar beruntun. Salah
        atau melewatkan soal memutus rentetan.
        <br />
        <b>Double Points</b> menggandakan poin jawaban dan kecepatan pada soal
        ke-6, 12, dan 18. Bonus Win Streak tetap +300.
        <h3>5. Sudden Death</h3>
        Jika posisi pertama seri, tim teratas bertanding lagi. Jawaban benar
        bernilai 1 poin tanpa bonus. Hanya pemimpin yang lanjut. Jika semua
        salah atau semua benar, coba lagi. Masih seri setelah 5 ronde tambahan?
        Juara bersama!
        <h3>6. Buka pembahasan</h3>Lingkaran menandai detail untuk diamati. Ciri
        visual bisa mengecoh. Label jawaban mengikuti sumber foto dan catatan
        pembuatan gambar AI.
      </div>
    </>
  );
}
export default function Game() {
  const [room, set] = useState<State | null>(null),
    [setup, configure] = useState(false),
    [count, setCount] = useState(4),
    [sec, setSec] = useState(30),
    [size, setSize] = useState(18),
    [level, setLevel] = useState("mixed"),
    [mode, setMode] = useState("live"),
    [names, rename] = useState(defaults),
    [code, input] = useState(""),
    [busy, lock] = useState(false),
    [showReactions, setShowReactions] = useState(true),
    [msg, say] = useState(""),
    [dialog, modal] = useState(""),
    [zoom, see] = useState<Pic | null>(null),
    [time, tick] = useState(0),
    [full, expand] = useState(false),
    [offline, warn] = useState(false),
    [copied, copy] = useState(false);
  const music = useMusic(setup, room, time);
  const current = useRef(""),
    secret = useRef(""),
    gap = useRef(0),
    active = useRef(false),
    timeout = useRef<any>(0);
  function toast(s: string) {
    clearTimeout(timeout.current);
    say(s);
    timeout.current = setTimeout(() => say(""), 4100);
  }
  function close() {
    modal("");
    see(null);
  }
  function leave() {
    current.current = "";
    set(null);
    configure(false);
    input("");
    close();
    warn(false);
    history.replaceState({}, "", location.pathname);
  }
  async function call(
    op: string,
    body: Record<string, unknown> = {},
    silent = false,
  ) {
    if (!silent && music.isHost) music.unlock();
    const target = current.current;
    if (!silent) {
      if (active.current) return;
      active.current = true;
      lock(true);
    }
    try {
      const before = Date.now();
      const response = await fetch(
        process.env.NEXT_PUBLIC_GAME_API || "/api/play",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: secret.current,
            code: target,
            idx: room?.idx,
            op,
            ...body,
          }),
          signal: AbortSignal.timeout(10000),
        },
      );
      const data = (await response.json()) as State & {
        error?: string;
        gone?: boolean;
      };
      if (target !== current.current) return;
      if (data.error) {
        if (data.gone && target) leave();
        if (!silent || data.gone) toast(data.error);
        return;
      }
      warn(false);
      gap.current = data.now - (Date.now() + before) / 2;
      tick(Date.now() + gap.current);
      current.current = data.code;
      if (!target) history.replaceState({}, "", "?room=" + data.code);
      set((old) =>
        old && old.code === data.code && old.rev > data.rev ? old : data,
      );
      if (!silent) close();
    } catch {
      if (!silent) toast("Koneksi gagal. Coba lagi.");
      else warn(true);
    } finally {
      if (!silent) {
        active.current = false;
        lock(false);
      }
    }
  }
  useEffect(() => {
    secret.current = localStorage.getItem("rc-device") || crypto.randomUUID();
    localStorage.setItem("rc-device", secret.current);
    const id = new URLSearchParams(location.search).get("room");
    if (id && /^\d{6}$/.test(id)) {
      input(id);
      void call("read", { code: id });
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const fs = () => expand(!!document.fullscreenElement);
    document.addEventListener("keydown", esc);
    document.addEventListener("fullscreenchange", fs);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("fullscreenchange", fs);
    };
  }, []);
  useEffect(() => {
    if (!room || room.mode === "local" || (room.phase === "end" && room.host))
      return;
    let loading = false;
    const refresh = async () => {
      if (!loading && !active.current && !document.hidden) {
        loading = true;
        await call("read", {}, true);
        loading = false;
      }
    };
    const task = setInterval(refresh, room.phase === "play" ? 950 : 1450);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(task);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [room?.code, room?.phase, room?.mode, room?.host]);
  useEffect(() => {
    window.scrollTo(0, 0);
    close();
    if (room?.phase !== "play") return;
    const timer = setInterval(() => tick(Date.now() + gap.current), 160);
    return () => clearInterval(timer);
  }, [room?.phase, room?.idx]);
  const r = room,
    link = r ? location.origin + "/?room=" + r.code : "";
  function home() {
    if (setup && !r) {
      configure(false);
      return;
    }
    if (r) modal("exit");
    else modal("info");
  }
  function header() {
    return (
      <header>
        <button className="brand" onClick={home}>
          <img src="/favicon.svg" alt="" />
          Reality Check
        </button>
        <div className="row">
          {r && <b className="pin">{r.code}</b>}
          {music.isHost && <MusicControl music={music} />}
          <button
            className="utility"
            onClick={() => modal("info")}
            aria-label="Cara main"
          >
            <CircleHelp />
            <span>Cara main</span>
          </button>
          <button
            className="utility fs"
            onClick={async () => {
              try {
                if (document.fullscreenElement) await document.exitFullscreen();
                else await document.documentElement.requestFullscreen();
              } catch {
                toast("Layar penuh tidak tersedia di browser ini.");
              }
            }}
            aria-label="Layar penuh"
          >
            {full ? <Shrink /> : <Expand />}
          </button>
          {(r || setup) && (
            <button className="utility" aria-label="Keluar" onClick={home}>
              <LogOut />
            </button>
          )}
        </div>
      </header>
    );
  }
  function homePage() {
    return (
      <div className="home">
        <div className="art">
          <h1>
            <span>ASLI</span>
            <em>atau</em>
            <strong>AI?</strong>
          </h1>
          <img
            src="/scout.webp"
            alt="Maskot kamera yang memeriksa foto dengan kaca pembesar"
          />
        </div>
        <section className="box join">
          <div className="badge">
            <Gamepad2 size={34} strokeWidth={2.5} />
          </div>
          <h2>Gabung tim</h2>
          <p>Masukkan kode dari pemandu.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (code.length !== 6) {
                toast("Masukkan 6 angka kode ruang.");
                return;
              }
              void call("read", { code });
            }}
          >
            <input
              className="digits"
              type="text"
              aria-label="Kode ruang"
              inputMode="numeric"
              placeholder="Kode 6 angka"
              autoComplete="off"
              value={code}
              onChange={(e) =>
                input(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
            />
            <button className="btn green" disabled={busy}>
              <Play size={23} fill="currentColor" />
              Masuk
            </button>
          </form>
          <div className="or">atau</div>
          <button
            className="btn yellow"
            onClick={() => {
              music.unlock();
              configure(true);
            }}
          >
            <Plus strokeWidth={3.4} />
            Buat permainan
          </button>
        </section>
      </div>
    );
  }
  function setupPage() {
    return (
      <section className="box settings">
        <h2>Buat permainan</h2>
        <p>Atur tim dan durasi setiap soal.</p>
        <div className="choices">
          {["live", "local"].map((v, i) => (
            <button
              key={v}
              className={v === mode ? "selected" : ""}
              onClick={() => setMode(v)}
            >
              {i ? <Monitor /> : <Smartphone />}
              {i ? "Satu layar" : "HP per tim"}
            </button>
          ))}
        </div>
        <div className="note">
          {mode === "live"
            ? "Setiap tim bergabung lewat QR dan menjawab dari satu HP."
            : "Pemandu mencatat pilihan semua tim. Tanpa bonus kecepatan."}
        </div>
        <div className="split">
          <h3>Nama tim</h3>
          <div className="row">
            <button
              disabled={count <= 2}
              className="tiny"
              aria-label="Kurangi tim"
              onClick={() => setCount(count - 1)}
            >
              <Minus />
            </button>
            <b>{count} tim</b>
            <button
              disabled={count >= 8}
              className="tiny"
              aria-label="Tambah tim"
              onClick={() => setCount(count + 1)}
            >
              <Plus />
            </button>
          </div>
        </div>
        <div className="grid">
          {names.slice(0, count).map((n, i) => (
            <label key={i}>
              <Team i={i} />
              <input
                aria-label={"Nama tim " + (i + 1)}
                value={n}
                maxLength={18}
                onChange={(e) =>
                  rename(names.map((s, k) => (k === i ? e.target.value : s)))
                }
              />
            </label>
          ))}
        </div>
        <div className="levels">
          <div className="split">
            <h3>Tingkat kesulitan</h3>
            <span>100 gambar</span>
          </div>
          <div className="choices" role="group" aria-label="Tingkat kesulitan">
            {[
              ["mixed", "Bertahap"],
              ["easy", "Mudah"],
              ["medium", "Sedang"],
              ["hard", "Sulit"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === level}
                className={id === level ? "selected" : ""}
                onClick={() => setLevel(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="note" aria-live="polite">
            {level === "mixed"
              ? "Mulai dari yang mudah, lalu naik ke sedang dan sulit."
              : level === "easy"
                ? "Cari kejanggalan yang mudah terlihat."
                : level === "medium"
                  ? "Telusuri pola, teks, dan sambungan benda."
                  : "Gambar bisa tampak alami. Cek sumber saat pembahasan."}{" "}
            Tiga soal terakhir selalu membandingkan dua gambar.
          </div>
        </div>
        <div className="grid options">
          {[
            [6, 12, 18],
            [15, 30, 45, 60],
          ].map((arr, i) => (
            <div key={i}>
              <h3>{i ? "Detik per soal" : "Jumlah soal"}</h3>
              <div className="choices">
                {arr.map((v) => (
                  <button
                    key={v}
                    className={(i ? sec : size) === v ? "selected" : ""}
                    onClick={() => (i ? setSec(v) : setSize(v))}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Competition size={size} />
        <button
          className="btn yellow"
          disabled={busy}
          onClick={() =>
            call("create", {
              size,
              level,
              sec,
              names: names.slice(0, count),
              mode,
            })
          }
        >
          <Gamepad2 />
          Buka lobi
        </button>
      </section>
    );
  }
  function game(g: State) {
    const {
      phase,
      host,
      me,
      teams,
      mode,
      idx,
      pics,
      size,
      start,
      sec,
      solution,
      stage,
      tieRound,
      tieLimit,
      nextTie,
      multiplier,
    } = g;
    const local = mode === "local",
      mine = teams[me],
      ready = teams.filter((t) => t.ready).length,
      competing = teams.filter((t) => t.eligible),
      answered = competing.filter((t) => t.answered).length;
    const progress = tieRound
      ? "Sudden Death · " + tieRound + "/" + tieLimit
      : stage + " · " + (idx + 1) + "/" + size;
    const event =
      multiplier === 2 ? (
        <span className="power">
          <Zap fill="currentColor" size={18} />
          Double Points · 2×
        </span>
      ) : tieRound ? (
        <span className="power duel">
          <Trophy size={18} /> {competing.length} tim · +1 jika benar
        </span>
      ) : null;
    const watching = !host && mine && !mine.eligible;
    const ordered = teams
      .map((t, i) => ({ ...t, i }))
      .sort((a, b) => b.points - a.points);
    const pair = pics.length === 2,
      choices = pair ? ["Gambar A", "Gambar B"] : ["Asli", "AI"];
    const left = Math.max(
      0,
      Math.min(sec, Math.ceil((start + sec * 1000 - time) / 1000)),
    );
    const wait = Math.ceil((start - time) / 1000);
    const hostBtn = (op: string, name: string, disabled = false) => (
      <button
        className="btn yellow"
        disabled={disabled || busy}
        onClick={() => call(op)}
      >
        <Play size={19} fill="currentColor" />
        {name}
      </button>
    );
    const teamHead = (
      <div className="strap">
        {host ? (
          local ? (
            "Satu layar"
          ) : (
            "Pemandu"
          )
        ) : mine ? (
          <>
            <Team i={me} />
            {mine.name}
          </>
        ) : (
          "Pilih tim"
        )}{" "}
        · {size} soal · {sec} detik
        {phase === "lobby" && g.difficulty ? " · " + g.difficulty : ""}
      </div>
    );
    if (!host && !mine && (phase !== "lobby" || local))
      return (
        <section className="box">
          <h2>{local ? "Mode satu layar" : "Permainan sudah dimulai"}</h2>
          <p>
            {local
              ? "Jawab langsung bersama pemandu."
              : "Gunakan HP yang dipakai saat memilih tim di lobi."}
          </p>
          <button className="btn yellow" onClick={leave}>
            Kembali
          </button>
        </section>
      );
    if (phase === "lobby")
      return (
        <section className={"box lobby " + (host && !local ? "wide" : "")}>
          {teamHead}
          <h2>
            {host
              ? local
                ? "Sudah siap?"
                : "Pindai untuk gabung"
              : mine
                ? "Tim kamu siap!"
                : "Pilih tim kamu"}
          </h2>
          {g.competition && <Competition size={size} />}
          <div className={host && !local ? "twins" : ""}>
            {host && !local && (
              <div className="scan">
                <QRCodeSVG size={220} value={link} marginSize={3} />
                <strong>
                  {g.code.slice(0, 3)} {g.code.slice(3)}
                </strong>
                <button
                  className="copy"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(link);
                      copy(true);
                      setTimeout(() => copy(false), 2000);
                    } catch {
                      modal("link");
                    }
                  }}
                >
                  <Copy size={18} />
                  {copied ? "Tersalin" : "Salin tautan"}
                </button>
              </div>
            )}
            <div className="roster">
              <p>
                {local
                  ? "Pemandu mencatat jawaban setiap tim."
                  : ready + " dari " + teams.length + " tim siap"}
              </p>
              {teams.map((t, i) => (
                <button
                  key={i}
                  className={"team " + (t.ready || local ? "ready" : "")}
                  disabled={
                    busy ||
                    (host && (local || !t.ready)) ||
                    (!host && (!!mine || t.ready))
                  }
                  onClick={() =>
                    host
                      ? call("unseat", { team: i })
                      : call("join", { team: i })
                  }
                >
                  <Team i={i} />
                  {t.name}
                  <small>
                    {local
                      ? ""
                      : t.ready
                        ? host
                          ? "Keluarkan"
                          : me === i
                            ? "Timmu"
                            : "Siap"
                        : host || mine
                          ? "Menunggu"
                          : "Pilih"}
                  </small>
                </button>
              ))}
              {host ? (
                hostBtn(
                  "start",
                  "Mulai permainan",
                  !local && ready < teams.length,
                )
              ) : mine ? (
                <>
                  <p>Tunggu pemandu memulai permainan.</p>
                  <button className="copy" onClick={() => call("leave")}>
                    Ganti tim
                  </button>
                </>
              ) : (
                <p>Satu HP untuk setiap tim.</p>
              )}
            </div>
          </div>
        </section>
      );
    if (phase === "play") {
      if (wait > 0)
        return (
          <div className="count" key={wait}>
            <b>{progress}</b>
            {event}
            <strong>{wait}</strong>
          </div>
        );
      return (
        <section className="arena">
          {host && !local && left > 0 && g.reactions?.length > 0 && (
            <ReactionStream events={g.reactions} visible={showReactions} />
          )}
          <div className="split">
            <b className="strap">{progress}</b>
            <b className="strap">
              <Timer size={19} />
              {left} dtk
            </b>
          </div>
          <div className="track">
            <i style={{ width: (100 * left) / sec + "%" }} />
          </div>
          {event}
          {watching && (
            <p>
              Tim kamu menonton · {competing.map((t) => t.name).join(" vs ")}
            </p>
          )}
          <h2>{pair ? "Mana yang dibuat AI?" : "Foto asli atau buatan AI?"}</h2>
          <div className={"photos " + (pair ? "pair" : "")}>
            {pics.map((p, j) => (
              <Picture
                key={p.url}
                p={p}
                label={pair ? "AB"[j] : ""}
                onZoom={() => see(p)}
              />
            ))}
          </div>
          {host ? (
            <div className="controls">
              {local ? (
                <div className="grid manual">
                  {teams.map(
                    (t, i) =>
                      t.eligible && (
                        <div className="team" key={i}>
                          <Team i={i} />
                          <b>{t.name}</b>
                          {choices.map((c, k) => (
                            <button
                              className={t.pick === k ? "selected" : ""}
                              key={k}
                              disabled={busy}
                              onClick={() => call("vote", { team: i, pick: k })}
                            >
                              {pair ? "AB"[k] : c}
                            </button>
                          ))}
                        </div>
                      ),
                  )}
                </div>
              ) : (
                <div className="row wrap">
                  {teams.map(
                    (t, i) =>
                      t.eligible && (
                        <span
                          className={"voted " + (t.answered ? "yes" : "")}
                          key={i}
                        >
                          {t.answered ? (
                            <Check size={18} />
                          ) : (
                            <Timer size={16} />
                          )}
                          {t.name}
                        </span>
                      ),
                  )}
                  <button
                    type="button"
                    className="reaction-toggle"
                    aria-label="Tampilkan reaksi"
                    aria-pressed={showReactions}
                    title={
                      showReactions ? "Sembunyikan reaksi" : "Tampilkan reaksi"
                    }
                    onClick={() => setShowReactions((v) => !v)}
                  >
                    <Smile size={19} />
                    Reaksi {showReactions ? "aktif" : "mati"}
                  </button>
                </div>
              )}
              {hostBtn(
                "show",
                "Buka jawaban · " + answered + "/" + competing.length,
                answered < competing.length && left > 0,
              )}
            </div>
          ) : watching ? (
            <p>Tunggu hasil ronde penentuan…</p>
          ) : (
            <div className="controls">
              {mine.answered || !left ? (
                <>
                  <div className="strap">
                    {mine.answered
                      ? "Terkunci · " + choices[mine.pick]
                      : "Waktu habis"}{" "}
                    · Tunggu pembahasan
                  </div>
                  {mine.answered && left > 0 && g.reactionPad && (
                    <ReactionPad
                      pad={g.reactionPad}
                      busy={busy}
                      time={time}
                      send={(emoji) => call("react", { emoji })}
                    />
                  )}
                </>
              ) : (
                <>
                  <p>{mine.name} · Jawaban tidak bisa diubah</p>
                  <div className="grid">
                    {choices.map((c, k) => (
                      <button
                        key={k}
                        disabled={busy}
                        className={"btn " + (k ? "pink" : "aqua")}
                        onClick={() => call("vote", { pick: k })}
                      >
                        {k ? <Sparkles /> : <Camera />}
                        {c}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </section>
      );
    }
    if (phase === "review") {
      const a = pair ? solution : 0,
        b = pair ? 1 - solution : 0,
        won = competing.filter((t) => t.pick === solution).length;
      return (
        <section className="box review wide">
          <div className="strap">
            {progress} ·{" "}
            {host || watching
              ? won + " dari " + competing.length + " tim benar"
              : mine.bonus
                ? "Benar! +" + mine.bonus + " poin"
                : mine.answered
                  ? "Belum tepat"
                  : "Waktu habis"}
          </div>
          <div className="row wrap">
            {event}
            {!tieRound &&
              teams.map(
                (t, i) =>
                  (host || i === me) &&
                  t.streakBonus > 0 && (
                    <span key={i} className="power hot">
                      <Flame size={17} fill="currentColor" />
                      {t.name} · Win Streak +300
                    </span>
                  ),
              )}
          </div>
          <h2>
            {pair
              ? choices[solution] + " buatan AI"
              : solution
                ? "Ini gambar AI!"
                : "Ini foto asli!"}
          </h2>
          <div className="twins">
            <Picture p={pics[a]} mark onZoom={() => see(pics[a])} />
            <div className="explain">
              <h3>{pics[a].title}</h3>
              <p>{pics[a].text}</p>
              <Credit p={pics[a]} />
              {pair && (
                <div className="also">
                  <button onClick={() => see(pics[b])}>
                    <img src={pics[b].url} alt="Perbesar foto asli" />
                  </button>
                  <div>
                    <b>{choices[b]} asli</b>
                    <p>{pics[b].text}</p>
                    <Credit p={pics[b]} />
                  </div>
                </div>
              )}
              <div className="stats">
                {choices.map((c, i) => {
                  const pct = Math.round(
                    (100 * competing.filter((t) => t.pick === i).length) /
                      competing.length,
                  );
                  return (
                    <div key={c}>
                      <div className="split">
                        <b>{c}</b>
                        <b>{pct}%</b>
                      </div>
                      <div className="track">
                        <i
                          style={{
                            width: pct + "%",
                            background: i ? "#ff5b96" : "#26becc",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
                {answered < competing.length && (
                  <small>
                    {competing.length - answered} tim tidak menjawab
                  </small>
                )}
              </div>
              {host ? (
                hostBtn(
                  "rank",
                  nextTie.length
                    ? "Lihat finalis"
                    : idx >= size - 1
                      ? "Lihat podium"
                      : "Lihat peringkat",
                )
              ) : (
                <b>Menunggu pemandu…</b>
              )}
            </div>
          </div>
        </section>
      );
    }
    const end = phase === "end";
    const winners = ordered.filter((t) => t.points === ordered[0].points);
    const upcomingDouble =
      g.competition && !end && idx + 1 < size && (idx + 2) % 6 === 0;
    return (
      <section className="box scores">
        {end && <Party end />}
        <Trophy size={50} fill="#ffce22" />
        <h2>
          {end
            ? winners.length > 1
              ? "Juara bersama"
              : "Podium juara"
            : nextTie.length
              ? "Sudden Death"
              : "Peringkat tim"}
        </h2>
        <p>
          {end
            ? "Selamat, " + winners.map((t) => t.name).join(" & ") + "!"
            : nextTie.length
              ? nextTie.map((i) => teams[i].name).join(" vs ")
              : "Setelah soal " + (idx + 1) + " dari " + size}
        </p>
        {nextTie.length > 0 && (
          <div className="tie-info">
            <b>
              <Trophy size={18} /> Ronde penentuan {tieRound + 1}/{tieLimit}
            </b>
            <div>
              Benar +1 poin, tanpa bonus. Hanya tim teratas yang lanjut.{" "}
              {tieRound + 1 === tieLimit
                ? "Jika masih seri, juara bersama."
                : ""}
            </div>
            {watching || (!host && !nextTie.includes(me)) ? (
              <b>Tim kamu menonton.</b>
            ) : null}
          </div>
        )}
        {upcomingDouble && (
          <span className="power">
            <Zap size={17} fill="currentColor" />
            Berikutnya · Double Points
          </span>
        )}
        {end && winners.length <= 3 && (
          <div className="podium">
            {ordered.slice(0, 3).map((t, i) => (
              <div
                key={i}
                style={{
                  background: colors[t.i],
                  order: [2, 1, 3][i],
                  height:
                    150 - ordered.findIndex((a) => a.points === t.points) * 26,
                }}
              >
                {t.points === ordered[0].points ? (
                  <Crown fill="gold" />
                ) : (
                  <Team i={t.i} />
                )}
                <b>{t.name}</b>
                <strong>{t.points}</strong>
              </div>
            ))}
          </div>
        )}
        {ordered.map((t) => (
          <div key={t.i} className={"team " + (me === t.i ? "ready" : "")}>
            <b>#{1 + ordered.findIndex((a) => a.points === t.points)}</b>
            <Team i={t.i} />
            <div className="team-name">
              <b>{t.name}</b>
              {!tieRound && t.streak > 0 && (
                <span className="run">
                  <Flame size={14} fill="currentColor" />
                  {t.streakBonus
                    ? "Win Streak +300"
                    : t.streak + " benar beruntun"}
                </span>
              )}
            </div>
            <small>
              {end
                ? t.correct + " benar"
                : !t.eligible
                  ? "Menonton"
                  : "+" + t.bonus}
            </small>
            <strong>{t.points}</strong>
          </div>
        ))}
        {host ? (
          end ? (
            <>
              <button
                className="btn yellow"
                disabled={busy}
                onClick={() => call("reset")}
              >
                <RotateCcw size={19} />
                Main lagi
              </button>
              <button className="copy" onClick={leave}>
                Kembali ke awal
              </button>
            </>
          ) : (
            hostBtn(
              "next",
              nextTie.length
                ? "Mulai Sudden Death"
                : upcomingDouble
                  ? "Mulai Double Points"
                  : "Soal berikutnya",
            )
          )
        ) : end ? (
          <button className="btn yellow" onClick={leave}>
            Keluar
          </button>
        ) : (
          <p>Tunggu soal berikutnya…</p>
        )}
      </section>
    );
  }
  return (
    <>
      <Party />
      {header()}
      <main>{r ? game(r) : setup ? setupPage() : homePage()}</main>
      {(dialog || zoom) && (
        <div className="overlay" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            className={zoom ? "zoom" : "box popup"}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="tiny close" aria-label="Tutup" onClick={close}>
              <X />
            </button>
            {dialog === "info" ? (
              <Rules />
            ) : dialog === "exit" ? (
              <>
                <h2>Keluar dari ruang?</h2>
                <p>
                  Gunakan kode {r?.code} di browser ini untuk kembali. Ruang
                  berlaku 24 jam.
                </p>
                <button className="btn pink" onClick={leave}>
                  Keluar
                </button>
                <button className="copy" onClick={close}>
                  Lanjut bermain
                </button>
              </>
            ) : dialog === "link" ? (
              <input value={link} readOnly onFocus={(e) => e.target.select()} />
            ) : zoom ? (
              <button className="magnify" onClick={close}>
                <img
                  src={zoom.url}
                  alt="Detail soal"
                  style={{
                    transformOrigin:
                      (zoom.x ?? 50) + "% " + (zoom.y ?? 50) + "%",
                    animation: zoom.x ? "focusIn .6s forwards" : "none",
                  }}
                />
              </button>
            ) : null}
          </div>
        </div>
      )}
      {(msg || offline) && (
        <div className="toast" role="status">
          {msg || "Koneksi terganggu, mencoba lagi…"}
        </div>
      )}
    </>
  );
}
