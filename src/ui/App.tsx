import { enableAudio, playBackground, playClick } from "./audio";
import { Fade } from "./Fade";
import { Portraits } from "./Portraits";
import { useEffect, useState, useRef } from "react";
import {
  Play,
  BookOpen,
  Settings,
  Images,
  Volume2,
  VolumeX,
  X,
  Plane,
  Save,
  History,
  Trophy,
  Home,
  FastForward,
  ChevronRight,
  RotateCcw,
  MapPin,
  ChevronsRight,
  MessageCircle,
} from "lucide-react";
import {
  advance,
  available,
  chapters,
  compile,
  episodeOf,
  endings,
  episodes,
  proceed,
  rank,
  restart,
  routes,
  score,
  standings,
  outfits,
  photos,
  photoAssets,
  retake,
  pictures,
  portrait,
  settle,
  soundtrack,
  start,
  tasks,
  type Lead,
  type Run,
  type Task,
} from "../engine/game";

const files = import.meta.glob<string>("../story/*.txt", {
  eager: true,
  query: "?raw",
  import: "default",
});
const lines = compile(
  Object.keys(files)
    .sort()
    .map((k) => files[k]),
);
const locations: Record<string, string> = {
  cafeteria: "Cafeteria",
  "cg-jet": "Narita Airport",
  "cg-managers": "Campus board",
  "cg-carpet": "Festival",
  "cg-outage": "Clubroom · Blackout",
  "cg-curry": "Cafeteria",
  "cg-grill": "Beach",
  "cg-lapels": "Station platform",
  "cg-soup": "Kitchen",
  "cg-pearls": "Fountain bench",
  "cg-downpour": "Emiko’s door",
  "cg-bookmark": "On the couch",
  "cg-eyeliner": "Main hall",
  airport: "Narita Airport",
  board: "Campus board",
  court: "Courtyard",
  tea: "Tea club",
  club: "Clubroom",
  evening: "Clubroom · Evening",
  night: "Station path",
  dark: "Clubroom · Blackout",
  festival: "Festival",
  fireworks: "Fireworks",
  beach: "Beach",
  train: "Last local",
  stage: "Main hall",
  library: "Library",
  "cg-stool": "Main hall",
  "cg-portrait": "Library stairs",
  "cg-hats": "Festival",
  "cg-angrychan": "Campus board",
  "cg-akane": "The ninth lamp",
  "cg-yumi": "Front steps",
  "cg-rina": "Somewhere in line",
  "cg-emiko": "Station steps",
  "cg-hikari": "Out of the rain",
  "cg-will": "Front steps",
};
const slots = ["Autosave", "Slot 1", "Slot 2", "Slot 3"];
const key = "beauty.v1.";
function read<T>(k: string, d: T): T {
  try {
    return JSON.parse(localStorage.getItem(key + k) ?? "null") ?? d;
  } catch {
    return d;
  }
}
function save(k: string, v: unknown) {
  try {
    localStorage.setItem(key + k, JSON.stringify(v));
  } catch {
    alert(
      "Could not save in this browser. Check storage permissions and available space.",
    );
  }
}
function slot(k: string) {
  const s = read<Run | null>(k, null);
  if (s?.version !== 1 || !Array.isArray(s.history) || !s.flags) return null;
  return settle(lines, { ...s, ...score(s.flags) });
}

const requested = new Set<string>();
function preload(index: number) {
  for (const line of lines.slice(index, index + 8)) {
    for (const asset of [
      line.bg,
      line.actor === "-" ? "" : portrait(line),
      ...photoAssets(line.photos),
    ]) {
      if (!asset || requested.has(asset)) continue;
      requested.add(asset);
      const image = new Image();
      image.fetchPriority = "low";
      image.src = "/assets/" + asset + ".webp";
    }
  }
}
const seen = new Set(read<string[]>("read", []));
function Board({ run }: { run: Run | null }) {
  const support = run?.support ?? 0;
  const names = standings(run ?? { scene: 1, support, flags: {} });
  const helped = routes[run?.flags.route ?? ""] ?? "Akane";
  return (
    <div className="board">
      <small>SPRING QUEEN</small>
      <h2>Campus standings</h2>
      {names.map((n, i) => (
        <div key={n} className={n.startsWith(helped) ? "akane" : ""}>
          <b>{i + 1}</b>
          {n}
        </div>
      ))}
      <p>
        {run && run.scene > 15
          ? "Counted on paper, forever"
          : support === 0
            ? "Voting open"
            : support === 1
              ? "Halfway to fourth place"
              : "Up one place today"}
      </p>
    </div>
  );
}
function Photos({ run, focus }: { run: Run; focus: string }) {
  if (focus === "cord")
    return (
      <img
        className="retake"
        src={"/assets/" + retake + ".webp"}
        alt="Akane yelling, one corner of her mouth beginning to smile"
      />
    );
  return (
    <div className="photos">
      <small>SPRING QUEEN</small>
      <div>
        {standings(run).map((name, i) => {
          const first = name.split(" ")[0] as Lead;
          return (
            <figure
              key={name}
              className={
                first +
                (focus === "all" ? "" : focus === first ? " on" : " off")
              }
            >
              <img alt={name} src={"/assets/" + photos[first] + ".webp"} />
              <figcaption>
                <b>{i + 1}</b> {name}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
export function App() {
  const [run, set] = useState<Run | null>(null);
  const [panel, open] = useState("");
  const [prefs, configure] = useState(() =>
    read("prefs", {
      speed: 65,
      music: 28,
      effects: 45,
      mute: false,
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    }),
  );
  const [count, reveal] = useState(0);
  const [skip, fast] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const line = lines.find((l) => l.id === run?.id) ?? lines[0];
  const playing = run && !run.finished;
  const full =
    line.board ||
    prefs.reduced ||
    prefs.speed === 100 ||
    count >= line.text.length;
  const unlocked = read<Task[]>("gallery", []);
  const auto = slot("Autosave");
  const resume = auto && (auto.finished ? proceed(lines, auto) : auto);
  const onward = run && proceed(lines, run);
  const episode = episodeOf((run ?? resume)?.scene ?? 1);
  const options = run ? available(line, run.flags) : line.options;
  const canSkip = seen.has(line.id) && !line.choice;

  // Clothes stay out of the gallery until somebody has worn them.
  const worn = outfits
    .filter(([first, last]) =>
      lines.some(
        (l) =>
          l.scene >= first &&
          l.scene <= last &&
          (seen.has(l.id) || (playing && l.id === run.id)),
      ),
    )
    .map(([, , outfit]) => outfit);

  const track = run && soundtrack(line);
  useEffect(() => {
    if (playing) preload(lines.indexOf(line));
  }, [line, playing]);
  useEffect(() => {
    save("prefs", prefs);
    const level = track === "airport" ? prefs.effects : prefs.music;
    void playBackground(track, prefs.mute ? 0 : level / 100);
  }, [prefs, track]);
  useEffect(() => {
    if (panel) {
      fast(false);
      dialog.current?.showModal();
      if (panel === "History") {
        const el = dialog.current!;
        el.scrollTop = el.scrollHeight;
      }
    } else dialog.current?.close();
  }, [panel]);
  useEffect(() => {
    if (!playing || panel || full || skip) return;
    const id = setInterval(
      () => reveal((n) => n + 1),
      Math.max(6, 70 - prefs.speed * 0.66),
    );
    return () => clearInterval(id);
  }, [line, playing, panel, full, prefs.speed, skip]);
  function enter(s: Run | null) {
    if (s) enableAudio();
    fast(false);
    open("");
    reveal(0);
    set(s);
    if (s) save("Autosave", s);
  }
  function go(option?: string) {
    if (!playing || panel) return;
    if (!full && !option && !skip) {
      reveal(line.text.length);
      return;
    }
    if (line.choice && !option) return;
    seen.add(line.id);
    save("read", [...seen]);
    const next = advance(lines, run, option);
    const ended = lines.find((l) => l.id === next.id)?.ending;
    if (next.finished && ended)
      save("endings", [...new Set([...read<string[]>("endings", []), ended])]);
    if (next.finished)
      save("gallery", [...new Set([...unlocked, next.flags.task])]);
    if (next.scene !== run.scene || next.finished || option)
      save("Autosave", next);
    if (!skip && !prefs.mute && (option || next.scene !== run.scene)) {
      playClick(prefs.effects / 100);
    }
    reveal(0);
    set(next);
  }
  useEffect(() => {
    if (!skip) return;
    if (!canSkip || !playing) {
      fast(false);
      return;
    }
    const id = setTimeout(() => go(), 90);
    return () => clearTimeout(id);
  }, [skip, run, canSkip]);
  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (panel || !playing || e.repeat || e.altKey || e.ctrlKey || e.metaKey)
        return;
      if (e.key === "Escape") {
        open("Settings");
        return;
      }
      if (full && options[Number(e.key) - 1]) go(options[Number(e.key) - 1].id);
      if (
        e.key === "ArrowRight" ||
        (["Enter", " "].includes(e.key) &&
          !(e.target instanceof HTMLButtonElement))
      ) {
        e.preventDefault();
        go();
      }
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  });
  function fresh() {
    enter(start(lines));
  }
  const utility = (
    <>
      <button onClick={() => open("Load game")}>
        <BookOpen />
        Load game
      </button>
      <button onClick={() => open("Gallery")}>
        <Images />
        Gallery
      </button>
      <button onClick={() => open("Settings")}>
        <Settings />
        Settings
      </button>
    </>
  );
  const task = run?.flags.task as Task;
  return (
    <main className={prefs.reduced ? "reduced" : ""}>
      {!playing ? (
        <section
          className={
            "title" +
            (run && line.ending ? " finale " + pictures[line.ending] : "")
          }
          style={
            run && line.ending
              ? {
                  backgroundImage: `url(/assets/${pictures[line.ending]}.webp)`,
                }
              : undefined
          }
        >
          <button
            className="mute"
            aria-label={prefs.mute ? "Enable sound" : "Mute sound"}
            onClick={() => configure({ ...prefs, mute: !prefs.mute })}
          >
            {prefs.mute ? <VolumeX /> : <Volume2 />}
          </button>
          {!run ? (
            <div className="cover">
              <h1>
                Beauty<span>and the</span>Americans
                <svg className="trail" viewBox="0 0 125 70">
                  <path d="M3 66 Q85 48 54 25 C32 14 31 71 111 9" />
                </svg>
                <Plane className="plane" />
              </h1>
              <div className="chapter">
                <small>CHAPTER {String(episode + 1).padStart(2, "0")}</small>
                <strong>{episodes[episode].title}</strong>
              </div>
              <button
                className="primary"
                onClick={() => (resume ? enter(resume) : fresh())}
              >
                <Play fill="currentColor" />
                {resume ? "Continue" : "Start game"}
                <ChevronRight />
              </button>
              {resume && (
                <button className="new" onClick={() => open("New game")}>
                  New game
                </button>
              )}
              <nav>{utility}</nav>
            </div>
          ) : (
            <div className="ending">
              <small>
                {line.ending
                  ? "ENDING"
                  : `CHAPTER ${String(episode + 1).padStart(2, "0")} COMPLETE`}
              </small>
              <h2>
                {line.ending ? endings[line.ending] : episodes[episode].ending}
              </h2>
              <p>
                {run.scene > 15
                  ? "First place · " + standings(run)[0]
                  : `${tasks[task]?.name ?? "Campaign"} · Akane placed ${rank(run.support) === 5 ? "5th" : "4th"} of 5`}
              </p>
              {onward && (
                <button className="primary" onClick={() => enter(onward)}>
                  <Play fill="currentColor" />
                  Continue to Chapter {episode + 2}
                </button>
              )}
              <button
                className={onward ? "" : "primary"}
                onClick={() => enter(restart(lines, run))}
              >
                <RotateCcw />
                Replay chapter
              </button>
              <button onClick={() => enter(null)}>
                <Home />
                Return to title
              </button>
              <button onClick={() => open("Gallery")}>
                <Images />
                Gallery
              </button>
            </div>
          )}
        </section>
      ) : (
        <section
          className={"stage" + (line.board ? " ranking" : "")}
          onClick={() => go()}
        >
          <Fade id={line.bg} still={prefs.reduced}>
            <div
              className={"backdrop at-" + line.bg}
              style={{ backgroundImage: "url(/assets/" + line.bg + ".webp)" }}
            />
          </Fade>
          <header onClick={(e) => e.stopPropagation()}>
            <span>
              <MapPin />
              {locations[line.bg]}
            </span>
            <button onClick={() => open("Standings")}>
              <Trophy />
              Standings
            </button>
          </header>
          <Fade
            id={
              line.board ? "-" : line.actor + portrait(line).split("-").length
            }
            still={prefs.reduced}
          >
            {line.actor !== "-" && !line.board && (
              <img
                className="actor"
                alt={line.actor + " • " + line.mood}
                src={"/assets/" + portrait(line) + ".webp"}
              />
            )}
          </Fade>
          {line.photos && <Photos run={run} focus={line.photos} />}
          {line.board && <Board run={run} />}
          <article>
            {full && line.choice && (
              <div className="choices">
                {options.map((o, i) => (
                  <button
                    key={o.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      go(o.id);
                    }}
                  >
                    <b>{i + 1}</b>
                    {o.label}
                  </button>
                ))}
              </div>
            )}
            <div
              className="speaker"
              data-speaker={line.speaker}
              data-narration={line.narration}
            >
              {!line.narration && <MessageCircle aria-hidden="true" />}
              {line.speaker}
              {line.narration && <span>Narration</span>}
            </div>
            <div
              className="words"
              aria-live="polite"
              aria-label={`${line.narration ? "Dave (narration)" : line.speaker} — ${line.board ? "I checked the rankings." : line.text}`}
            >
              {line.board
                ? "I checked the rankings."
                : full
                  ? line.text
                  : line.text.slice(0, count)}
              {full && !line.choice && <ChevronsRight />}
            </div>
            <footer onClick={(e) => e.stopPropagation()}>
              <button title="History" onClick={() => open("History")}>
                <History />
                <span>History</span>
              </button>
              <button
                title="Skip read lines"
                disabled={!canSkip && !skip}
                onClick={() => fast(!skip)}
              >
                <FastForward />
                <span>{skip ? "Stop" : "Skip"}</span>
              </button>
              <button title="Save game" onClick={() => open("Save game")}>
                <Save />
                <span>Save</span>
              </button>
              <button title="Load game" onClick={() => open("Load game")}>
                <BookOpen />
                <span>Load</span>
              </button>
              <button title="Settings" onClick={() => open("Settings")}>
                <Settings />
                <span>Settings</span>
              </button>
              <button
                title="Title"
                onClick={() => {
                  save("Autosave", run);
                  enter(null);
                }}
              >
                <Home />
                <span>Title</span>
              </button>
            </footer>
          </article>
        </section>
      )}
      <dialog ref={dialog} onCancel={() => open("")}>
        <div className="heading">
          <h2>{panel}</h2>
          <button aria-label="Close" onClick={() => open("")}>
            <X />
          </button>
        </div>
        {panel === "New game" && (
          <>
            <p>Replace your autosave? Manual slots will stay available.</p>
            <button className="primary" onClick={fresh}>
              Start new game
            </button>
          </>
        )}
        {panel === "Standings" && <Board run={run} />}
        {panel === "History" && (
          <>
            {run?.history.map((s, i) => (
              <p key={i}>{s}</p>
            ))}
            <p>{line.board ? "Standings" : line.text}</p>
          </>
        )}
        {panel === "Gallery" && (
          <>
            <Portraits worn={worn} metIto={seen.has("65-025")} />
            <h3>Endings</h3>
            {Object.entries(endings).map(([id, title]) => (
              <div className="memory" key={id}>
                {read<string[]>("endings", []).includes(id) ? (
                  <>
                    <img
                      className="wide"
                      alt={title}
                      src={"/assets/" + pictures[id] + ".webp"}
                    />
                    {title}
                  </>
                ) : (
                  "Locked"
                )}
              </div>
            ))}
            <h3>Afternoon memories</h3>
            <p>Finish each campaign task to unlock its memory.</p>
            {Object.entries(tasks).map(([k, t]) => (
              <div className="memory" key={k}>
                {unlocked.includes(k as Task) ? (
                  <>
                    <img
                      alt={t.person}
                      src={"/assets/" + t.person + "-happy.webp"}
                    />
                    {t.name}
                  </>
                ) : (
                  "Locked"
                )}
              </div>
            ))}
          </>
        )}
        {["Save game", "Load game"].includes(panel) && (
          <>
            <p>
              Saves are local to this browser. Selecting a save slot replaces
              its contents.
            </p>
            {slots.map((k, i) => {
              const s = slot(k),
                writing = panel === "Save game";
              return (
                <button
                  key={k}
                  className="slot"
                  disabled={writing ? !i : !s}
                  onClick={() => {
                    if (writing) {
                      save(k, run);
                      open("");
                    } else enter(s);
                  }}
                >
                  {k}
                  <span>
                    {s
                      ? s.finished
                        ? (endings[
                            lines.find((l) => l.id === s.id)?.ending ?? ""
                          ] ?? `Chapter ${episodeOf(s.scene) + 1} complete`)
                        : chapters[s.scene - 1] + " · " + s.id
                      : "Empty"}
                  </span>
                </button>
              );
            })}
          </>
        )}
        {panel === "Settings" && (
          <>
            {(["speed", "music", "effects"] as const).map((k, i) => (
              <label key={k}>
                {["Text speed", "Music", "Effects & ambience"][i]}
                <input
                  type="range"
                  value={prefs[k]}
                  onChange={(e) =>
                    configure({ ...prefs, [k]: +e.target.value })
                  }
                />
              </label>
            ))}
            {(["mute", "reduced"] as const).map((k, i) => (
              <label key={k}>
                {i ? "Reduce motion & show full text" : "Mute sound"}
                <input
                  type="checkbox"
                  checked={prefs[k]}
                  onChange={(e) =>
                    configure({ ...prefs, [k]: e.target.checked })
                  }
                />
              </label>
            ))}
            <p>
              Tap the scene or press → to advance. Use number keys for choices.
              Skip stops at unread lines and decisions.
            </p>
            <button onClick={() => open("Credits")}>Credits</button>
          </>
        )}
        {panel === "Credits" && (
          <p>
            Based on the original Beauty and the Americans outline. Demo
            illustrations made with OpenAI ImageGen. Main theme and effects made
            with Sound. Other music written for the game and played on
            GeneralUser GS by S. Christian Collins. Playfair Display, Caveat and
            Nunito Sans under the SIL Open Font License. Icons by Lucide.
          </p>
        )}
      </dialog>
    </main>
  );
}
