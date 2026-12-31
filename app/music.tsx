"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music2 } from "lucide-react";

type Clip = "lobby" | "quiz" | "win";
type Cue =
  | "idle"
  | "lobby"
  | "quiz"
  | "rush"
  | "pause"
  | "review"
  | "rank"
  | "win";
type Voice = { clip: Clip; source: AudioBufferSourceNode; level: GainNode };
const tracks: Record<Cue, Clip | null> = {
  idle: null,
  lobby: "lobby",
  quiz: "quiz",
  rush: "quiz",
  pause: null,
  review: "lobby",
  rank: "lobby",
  win: "win",
};
const levels: Record<Cue, number> = {
  idle: 0,
  lobby: 0.91,
  quiz: 0.86,
  rush: 0.95,
  pause: 0,
  review: 0.29,
  rank: 0.75,
  win: 1,
};

function ramp(param: AudioParam, value: number, time: number, seconds: number) {
  const before = param.value;
  param.cancelScheduledValues(time);
  param.setValueAtTime(before, time);
  param.linearRampToValueAtTime(value, time + seconds);
}

class Score {
  ctx = new AudioContext();
  volume = this.ctx.createGain();
  buffers = new Map<Clip, Promise<AudioBuffer>>();
  voice: Voice | null = null;
  cue: Cue = "idle";
  stamp = 0;
  constructor() {
    this.volume.gain.value = 0;
    this.volume.connect(this.ctx.destination);
  }
  load(clip: Clip) {
    let saved = this.buffers.get(clip);
    if (!saved) {
      saved = fetch("/audio/" + clip + ".mp3")
        .then((res) => {
          if (!res.ok) throw Error("audio");
          return res.arrayBuffer();
        })
        .then((data) => this.ctx.decodeAudioData(data));
      this.buffers.set(clip, saved);
      saved.catch(() => this.buffers.delete(clip));
    }
    return saved;
  }
  stop() {
    const voice = this.voice;
    if (!voice) return;
    this.voice = null;
    const now = this.ctx.currentTime;
    ramp(voice.level.gain, 0, now, 0.22);
    voice.source.stop(now + 0.23);
  }
  async play(cue: Cue) {
    const id = ++this.stamp;
    this.cue = cue;
    const clip = tracks[cue];
    if (this.voice?.clip !== clip) this.stop();
    if (!clip) return;
    if (!this.voice) {
      const buf = await this.load(clip);
      if (id !== this.stamp) return;
      const source = this.ctx.createBufferSource(),
        level = this.ctx.createGain();
      level.gain.value = 0;
      source.buffer = buf;
      source.loop = clip !== "win";
      source.connect(level).connect(this.volume);
      this.voice = { source, level, clip };
      source.onended = () => {
        source.disconnect();
        level.disconnect();
        if (this.voice?.source === source) this.voice = null;
      };
      source.start();
    }
    const now = this.ctx.currentTime;
    ramp(this.voice.level.gain, levels[cue], now, cue === "win" ? 0.045 : 0.27);
    ramp(this.voice.source.playbackRate, cue === "rush" ? 1.1 : 1, now, 0.45);
  }
  dispose() {
    ++this.stamp;
    this.voice?.source.stop();
    this.voice = null;
    this.ctx.onstatechange = null;
    void this.ctx.close();
  }
}
type View = { host: boolean; phase: string; sec: number; start: number };
export function useMusic(setup: boolean, room: View | null, now: number) {
  const [volume, setVolume] = useState(48);
  const [ready, setReady] = useState(false);
  const [failed, fail] = useState(false);
  const mixer = useRef<Score | null>(null);
  const isHost = room ? room.host : setup;
  const remaining = room ? room.start + room.sec * 1000 - now : 0;
  const cue: Cue = !isHost
    ? "idle"
    : room?.phase === "play"
      ? remaining <= 0
        ? "pause"
        : remaining <= 5000
          ? "rush"
          : "quiz"
      : room?.phase === "review"
        ? "review"
        : room?.phase === "rank"
          ? "rank"
          : room?.phase === "end"
            ? "win"
            : "lobby";
  useEffect(() => {
    const saved = localStorage.getItem("rc-music-volume");
    if (saved !== null && Number.isFinite(+saved))
      setVolume(Math.max(0, Math.min(+saved, 100)));
    return () => {
      mixer.current?.dispose();
      mixer.current = null;
    };
  }, []);
  // Audio must be unlocked by a user gesture, especially on mobile Safari.
  function unlock(force = false) {
    if (
      (!volume && !force) ||
      (mixer.current?.ctx.state === "running" && !failed)
    )
      return;
    try {
      if (!mixer.current) {
        const s = (mixer.current = new Score());
        s.ctx.onstatechange = () => setReady(s.ctx.state === "running");
      }
      const m = mixer.current;
      fail(false);
      void m.ctx
        .resume()
        .then(() => setReady(m.ctx.state === "running"))
        .catch(() => fail(true));
    } catch {
      fail(true);
    }
  }
  function adjust(value: number) {
    if (value > 0) unlock(true);
    setVolume(value);
    localStorage.setItem("rc-music-volume", String(value));
  }
  useEffect(() => {
    const m = mixer.current;
    if (!ready || !m) return;
    ramp(m.volume.gain, volume / 100, m.ctx.currentTime, 0.08);
  }, [volume, ready]);
  const enabled = volume > 0;
  useEffect(() => {
    const m = mixer.current;
    if (!m || !ready || failed) return;
    let live = true;
    m.play(enabled ? cue : "idle").catch(() => {
      if (live) fail(true);
    });
    if (enabled && isHost && cue === "lobby") {
      void m.load("quiz").catch(() => {});
      void m.load("win").catch(() => {});
    }
    return () => {
      live = false;
    };
  }, [ready, enabled, cue, failed, isHost]);
  const on = ready && enabled && !failed;
  return { isHost, unlock, volume, adjust, failed, on };
}

export function MusicControl({
  music,
}: {
  music: ReturnType<typeof useMusic>;
}) {
  const [open, toggle] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const remembered = useRef(48);
  const { on, volume, failed, adjust, unlock } = music;
  useEffect(() => {
    if (!open) return;
    const click = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) toggle(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    document.addEventListener("pointerdown", click);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", click);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div className="music" ref={box}>
      <button
        className="utility"
        title="Musik latar"
        aria-label="Musik latar"
        aria-expanded={open}
        onClick={() => {
          if (!on && volume) unlock();
          toggle(!open);
        }}
      >
        {on ? <Volume2 /> : <VolumeX />}
      </button>
      {open && (
        <div className="music-card">
          <div className="split">
            <b>
              <Music2 size={17} /> Musik latar
            </b>
            <span>{volume}%</span>
          </div>
          <input
            aria-label="Volume musik"
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => adjust(Number(e.target.value))}
          />
          <button
            className="music-switch"
            onClick={() => {
              if (on) {
                remembered.current = volume;
                adjust(0);
              } else adjust(volume || remembered.current);
            }}
          >
            {on ? <VolumeX size={18} /> : <Volume2 size={18} />}
            {failed
              ? "Coba putar lagi"
              : on
                ? "Matikan musik"
                : "Nyalakan musik"}
          </button>
        </div>
      )}
    </div>
  );
}
