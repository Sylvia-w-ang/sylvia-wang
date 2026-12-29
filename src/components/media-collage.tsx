import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { GripHorizontal, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AwardGroup, AwardPhoto, CollageLayout } from "@/data/awards";

type Position = { x: number; y: number };

function DraggableFrame({ children, label, className }: { children: ReactNode; label: string; className: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const drag = useRef<{ pointer: number; x: number; y: number; start: Position } | null>(null);

  function move(x: number, y: number) {
    const element = frame.current;
    const parent = element?.parentElement;
    if (!element || !parent) return;
    const bounds = parent.getBoundingClientRect();
    const rect = element.getBoundingClientRect();
    setPosition({
      x: position.x + Math.max(bounds.left - rect.left, Math.min(x - position.x, bounds.right - rect.right)),
      y: position.y + Math.max(bounds.top - rect.top, Math.min(y - position.y, bounds.bottom - rect.bottom)),
    });
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as HTMLElement).closest("video, a")) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, start: position };
    setActive(true);
  }

  return (
    <div ref={frame} className={`${className} media-collage-frame scrapbook-photo`} data-dragging={active} style={{ translate: `${position.x}px ${position.y}px` }}
      onPointerDown={start}
      onPointerMove={event => {
        const current = drag.current;
        if (current?.pointer !== event.pointerId) return;
        move(current.start.x + event.clientX - current.x, current.start.y + event.clientY - current.y);
      }}
      onPointerUp={() => { drag.current = null; setActive(false); }}
      onPointerCancel={() => { drag.current = null; setActive(false); }}>
      <Button variant="ghost" aria-label={`Move ${label}`} title={`Drag to move ${label}`} className="collage-grip h-6 w-full rounded-none p-0"
        onKeyDown={event => {
          const directions: Record<string, Position> = { ArrowLeft: { x: -10, y: 0 }, ArrowRight: { x: 10, y: 0 }, ArrowUp: { x: 0, y: -10 }, ArrowDown: { x: 0, y: 10 } };
          const direction = directions[event.key];
          if (!direction) return;
          event.preventDefault();
          move(position.x + direction.x, position.y + direction.y);
        }}><GripHorizontal aria-hidden="true" /></Button>
      {children}
    </div>
  );
}

export function MediaCollage({ video, photos, layout }: { video?: NonNullable<AwardGroup["video"]> | undefined; photos: AwardPhoto[]; layout: CollageLayout }) {
  const [revision, setRevision] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    let width = element.clientWidth;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      setRevision(current => current + 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="mb-2 flex justify-end">
        <Button variant="ghost" size="icon" aria-label="Reset collage positions" title="Reset collage positions" onClick={() => setRevision(current => current + 1)}><RotateCcw /></Button>
      </div>
      <div ref={container} className={`media-collage media-collage--${layout}`}>
        {video && (
          <DraggableFrame key={`video-${revision}`} label="Poomsae video" className="media-collage-video">
            <video controls autoPlay muted loop playsInline preload="metadata" poster={video.poster} aria-label="Taekwondo Poomsae performance" className="block aspect-[9/16] w-full bg-background object-contain">
              <source src={video.src} type="video/mp4" />
              <a href={video.src}>View Poomsae performance</a>
            </video>
            {video.caption && <p className="mt-3 font-mono text-xs text-muted-foreground">{video.caption}</p>}
          </DraggableFrame>
        )}
        {photos.map(photo => (
          <DraggableFrame key={`${photo.src}-${revision}`} label={photo.label} className={`media-collage-slot media-collage-slot-${photo.slot}`}>
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" draggable={false} className="block h-auto w-full select-none" />
          </DraggableFrame>
        ))}
      </div>
    </>
  );
}
