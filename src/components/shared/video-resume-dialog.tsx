
"use client";

import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface VideoResumeDialogProps {
  videoId: string;
}

export function VideoResumeDialog({
  videoId,
}: VideoResumeDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const previewUrl = `https://drive.google.com/file/d/${videoId}/preview`;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg border border-accent/60 bg-accent/10 px-5 py-3 text-sm font-semibold text-foreground animate-[video-pulse_1.8s_ease-in-out_infinite] transition-all duration-300 hover:border-accent hover:bg-accent/15 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Play
          size={16}
          className="transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        />
        Video Resume
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="video-resume-title"
        onCancel={handleClose}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setIsOpen(false);
          }
        }}
        className="fixed m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl border border-border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Personal Introduction
            </p>

            <h2
              id="video-resume-title"
              className="mt-1 text-lg font-semibold"
            >
              Video Resume
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close video resume"
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={20} />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          {isOpen && (
            <iframe
              src={previewUrl}
              title="Md Ashaduzzaman Ashik - Video Resume"
              className="h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>

        <div className="border-t border-border px-5 py-3">
          <p className="text-xs text-muted-foreground">
            A short introduction to my professional background,
            engineering interests, and career journey.
          </p>
        </div>
      </dialog>
    </>
  );
}
