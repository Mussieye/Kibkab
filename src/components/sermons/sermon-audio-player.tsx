"use client";

import { useState } from "react";

type SermonAudioPlayerProps = {
  title: string;
  src?: string;
};

export function SermonAudioPlayer({ title, src }: SermonAudioPlayerProps) {
  const [unavailable, setUnavailable] = useState(!src);

  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#111111] p-6 sm:p-8">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/60">
        Listen
      </p>
      <h2 className="mb-4 font-serif text-2xl font-semibold text-neutral-100">{title}</h2>
      {unavailable ? (
        <p className="text-sm leading-relaxed text-neutral-500">
          The audio recording will appear here after it is published. You can still read the message notes below.
        </p>
      ) : (
        <audio
          controls
          preload="none"
          src={src}
          className="w-full"
          onError={() => setUnavailable(true)}
        >
          Your browser does not support audio playback.
        </audio>
      )}
    </section>
  );
}
