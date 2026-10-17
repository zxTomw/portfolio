"use client";

import {
  ArrowUpRight,
  Box,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { StudioController } from "./create-studio";
import { StudioIllustration } from "./studio-illustration";

const objects = [
  {
    id: "ragbox",
    number: "01",
    label: "Ragbox",
    title: "A search engine in your browser.",
    description:
      "Local retrieval, persistent indexes, and cited AI answers. Built with Castorini.",
    target: "ragbox",
  },
  {
    id: "path-robot",
    number: "02",
    label: "Robotics",
    title: "A robot with a sense of direction.",
    description: "LiDAR, obstacle maps, and the search for a better route.",
    target: "path-robot",
  },
  {
    id: "navigoose",
    number: "03",
    label: "Vision",
    title: "A second set of eyes.",
    description:
      "A little camera with a bigger purpose: making the world more accessible.",
    target: "navigoose",
  },
  {
    id: "personal-notes",
    number: "04",
    label: "Notes",
    title: "Notes that connect the dots.",
    description:
      "Turning a pile of documents into something you can learn from.",
    target: "personal-notes",
  },
  {
    id: "cli-chess",
    number: "05",
    label: "Chess",
    title: "Always thinking a few moves ahead.",
    description: "A C++ chess engine, minimax, and a familiar rabbit hole.",
    target: "cli-chess",
  },
  {
    id: "waterloo",
    number: "06",
    label: "ION",
    title: "A little piece of Waterloo.",
    description:
      "A miniature ION on the shelf. A nod to the place where I study and build.",
    target: "about",
  },
];

export function Studio({ projectIds }: { projectIds: string[] }) {
  const activeObjects = useMemo(
    () =>
      objects.filter(
        (item) => item.id === "waterloo" || projectIds.includes(item.id),
      ),
    [projectIds],
  );
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<StudioController | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "illustration">(
    "loading",
  );
  const [night, setNight] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const preferences = useRef({
    night: false,
    playing: true,
    selected: null as string | null,
  });

  const selectObject = useCallback((id: string) => {
    setSelected(id);
    preferences.current.selected = id;
    controller.current?.select(id);
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let started = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      preferences.current.playing = !motion.matches;
      setPlaying(!motion.matches);
      controller.current?.setPlaying(!motion.matches);
    };
    updateMotionPreference();
    motion.addEventListener("change", updateMotionPreference);

    async function start() {
      if (started || cancelled) return;
      started = true;
      try {
        const { createStudio } = await import("./create-studio");
        if (cancelled || !element) return;
        const studio = createStudio(element, {
          objectIds: activeObjects.map((item) => item.id),
          onSelect: selectObject,
          onContextLost: () => {
            if (!cancelled) setStatus("illustration");
          },
          playing: preferences.current.playing,
        });
        controller.current = studio;
        studio.setNight(preferences.current.night);
        if (preferences.current.selected)
          studio.select(preferences.current.selected);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("illustration");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void start();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener("change", updateMotionPreference);
      controller.current?.dispose();
      controller.current = null;
    };
  }, [selectObject, activeObjects]);

  function toggleNight() {
    const next = !night;
    preferences.current.night = next;
    setNight(next);
    controller.current?.setNight(next);
  }

  function toggleMotion() {
    const next = !playing;
    preferences.current.playing = next;
    setPlaying(next);
    controller.current?.setPlaying(next);
  }

  const object = activeObjects.find((item) => item.id === selected);

  return (
    <div
      className="studio"
      id="studio"
      aria-label="Tom’s interactive workspace"
    >
      <div className="studio-topline">
        <span className="studio-room-label">
          <Box size={11} strokeWidth={1.2} /> MY LITTLE CORNER OF THE INTERNET
        </span>
        <div className="studio-controls" aria-label="Room controls">
          <button
            type="button"
            onClick={toggleNight}
            disabled={status !== "ready"}
            title={night ? "Switch to daytime" : "Switch to nighttime"}
            aria-label={night ? "Switch to daytime" : "Switch to nighttime"}
            aria-pressed={night}
          >
            {night ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            type="button"
            onClick={toggleMotion}
            disabled={status !== "ready"}
            title={playing ? "Pause animation" : "Play animation"}
            aria-label={playing ? "Pause animation" : "Play animation"}
            aria-pressed={!playing}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button
            type="button"
            onClick={() => controller.current?.reset()}
            disabled={status !== "ready"}
            title="Reset room view"
            aria-label="Reset room view"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
      <div className={`studio-stage ${night ? "is-night" : ""}`}>
        <div className="studio-sticker" aria-hidden="true">
          make yourself
          <br />
          at home.
          <svg viewBox="0 0 50 30" fill="none">
            <path
              d="M5 3Q4 23 36 20M28 13l9 7-10 6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          className={`studio-fallback ${status === "ready" ? "is-hidden" : ""}`}
          aria-hidden={status === "ready"}
        >
          <StudioIllustration />
        </div>
        <div className="studio-canvas" ref={host} aria-hidden="true" />
        {status === "loading" && (
          <span className="studio-loading" role="status">
            SETTING THE DESK…
          </span>
        )}
      </div>
      <div
        className="studio-object-nav"
        role="group"
        aria-label="Explore the objects in my room"
      >
        {activeObjects.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectObject(item.id)}
            aria-label={`Explore ${item.label}: ${item.title}`}
            aria-pressed={selected === item.id}
          >
            <span>{item.number}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="studio-caption">
        <div aria-live="polite" aria-atomic="true">
          <h2>{object?.title ?? "A room full of rabbit holes."}</h2>
          <p>
            {object?.description ??
              (status === "illustration"
                ? "The illustrated edition. Pick an object above to find its story."
                : "A few things I’m into. Pick an object to find its story.")}
          </p>
        </div>
        {object ? (
          <a
            href={`#${object.target}`}
            aria-label={`Read more about ${object.label}`}
          >
            <ArrowUpRight size={17} />
          </a>
        ) : (
          <span className="studio-hint">
            <span className="studio-hint-desktop">
              DRAG TO ROTATE
              <br />
              CLICK TO EXPLORE
            </span>
            <span className="studio-hint-mobile">
              PICK AN OBJECT
              <br />
              TAKE A LOOK
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
