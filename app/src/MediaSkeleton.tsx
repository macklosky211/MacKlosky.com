"use client";
import Image, { ImageProps } from "next/image";
import { useCallback, useEffect, useState } from "react";

// Minimum time the skeleton stays up, so it is visible even when media loads instantly.
export const SKELETON_MIN_MS = 800;
// Duration of the skeleton fade-out and media fade-in.
export const SKELETON_FADE_CLASS = "transition-opacity duration-700";

// Tracks whether an image/video is ready to show. Ready means it has loaded AND the
// minimum skeleton time has passed. Handles media cached before hydration, where the
// load event would have been missed.
export function useMediaLoaded() {
  const [ready, setReady] = useState(false);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), SKELETON_MIN_MS);
    return () => clearTimeout(timer);
  }, []);

  const ref = useCallback((el: HTMLImageElement | HTMLVideoElement | null) => {
    if (!el) return;
    const loaded =
      el instanceof HTMLImageElement ? el.complete && el.naturalWidth > 0 : el.readyState >= 2;
    if (loaded) setReady(true);
  }, []);

  return { loaded: ready && minTimePassed, ref, onLoad: () => setReady(true) };
}

// Pulsing placeholder that fades out once `visible` is false. Parent must be `relative`.
export function Skeleton({ visible, className = "" }: { visible: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 animate-pulse bg-surface-media/60 ${SKELETON_FADE_CLASS} ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      } ${className}`}
    />
  );
}

type SkeletonVideoProps = {
  src: string;
  className?: string;
  // Applied to the outer wrapper (e.g. a fixed height).
  wrapperClassName?: string;
};

// Video with a 16:9 skeleton. The skeleton fades out and the video fades in once ready.
export function SkeletonVideo({ src, className = "", wrapperClassName = "" }: SkeletonVideoProps) {
  const media = useMediaLoaded();
  return (
    <div className={`relative ${media.loaded ? "" : "aspect-video"} ${wrapperClassName}`}>
      <Skeleton visible={!media.loaded} className="rounded-xl" />
      <video
        ref={media.ref}
        onLoadedData={media.onLoad}
        autoPlay
        loop
        muted
        playsInline
        className={`${className} ${SKELETON_FADE_CLASS} ${media.loaded ? "opacity-100" : "opacity-0"}`}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

// next/image with a 16:9 skeleton. The skeleton fades out and the image fades in once ready.
export function SkeletonImage(props: ImageProps) {
  const media = useMediaLoaded();
  return (
    <div className={`relative ${media.loaded ? "" : "w-full aspect-video"}`}>
      <Skeleton visible={!media.loaded} className="rounded-sm" />
      <Image
        {...props}
        ref={media.ref}
        onLoad={media.onLoad}
        className={`${props.className ?? ""} ${SKELETON_FADE_CLASS} ${media.loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
