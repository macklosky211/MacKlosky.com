"use client";
import { useEffect, useMemo, useRef } from "react";
import { Highlights } from "./highlights/Highlights";
import { useSoftSnap } from "./highlights/softSnap";

/** Highlights plus the soft snap across [hero, highlight 1, 2, 3]. The hero stays untouched; its ref is filled by id. */
export function HomeScenes() {
  const hero = useRef<HTMLElement | null>(null);
  const one = useRef<HTMLElement | null>(null);
  const two = useRef<HTMLElement | null>(null);
  const three = useRef<HTMLElement | null>(null);
  const scenes = useMemo(() => [one, two, three], []);
  const targets = useMemo(() => [hero, one, two, three], []);

  useEffect(() => { hero.current = document.getElementById("TitleCard"); }, []);
  useSoftSnap(targets);

  return <Highlights sceneRefs={scenes} />;
}
