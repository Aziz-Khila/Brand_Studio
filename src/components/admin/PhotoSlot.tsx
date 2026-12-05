"use client";

import { useRef, useState } from "react";
import { checkerStyle } from "./ui";

/** Below this the cut-out is enlarged noticeably in the 1280×1520 product frame. */
const MIN_LONG_SIDE = 1200;

export function PhotoSlot({
  label,
  url,
  onFile,
  onClear,
  placeholder = "Drop a photo or click to browse",
  footwear = false,
}: {
  label: string;
  url: string | null;
  onFile: (file: File) => void;
  onClear: () => void;
  placeholder?: string;
  /** Shoes are shot in landscape, clothing in portrait. */
  footwear?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  /** Pixel size of the loaded photo, tagged with its url so a replaced photo never shows the old one. */
  const [size, setSize] = useState<{ url: string; width: number; height: number } | null>(null);
  const loaded = size && size.url === url ? size : null;
  const small = loaded && Math.max(loaded.width, loaded.height) < MIN_LONG_SIDE;
  const optimal = footwear ? "1600 × 1200 px (landscape 4:3)" : "1280 × 1600 px (portrait 4:5)";

  const pick = (files: FileList | null) => {
    const file = files?.[0];
    if (file && file.type.startsWith("image/")) onFile(file);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="eyebrow text-muted">{label}</span>
        {url && (
          <button type="button" onClick={onClear} className="eyebrow text-muted hover:text-ink">
            Remove
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          pick(event.dataTransfer.files);
        }}
        className={`relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed transition-colors ${
          over ? "border-ink bg-ink/5" : "border-ink/20 hover:border-ink/45"
        }`}
        style={url ? checkerStyle : undefined}
      >
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt={label}
            onLoad={(event) => setSize({ url, width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          <span className="px-6 text-center text-sm text-muted">
            {placeholder}
            <span className="mt-2 block text-xs">Best: {optimal}</span>
          </span>
        )}
      </button>
      {loaded && (
        <p className={`mt-1.5 text-xs ${small ? "text-red-800" : "text-muted"}`}>
          {loaded.width} × {loaded.height} px{small ? `: small, may look blurry. Best: ${optimal}` : " ✓"}
        </p>
      )}
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          pick(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}
