"use client";

import usePlayerStore from "@/store/playerStore";

import {
  X,
  Trash2,
  Play,
  ListMusic,
  GripVertical,
  Music2,
} from "lucide-react";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

function SortableTrack({ track, index, onPlay, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: track.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
    position: "relative",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex min-w-0 items-center gap-2 rounded-xl border border-transparent p-2 transition hover:border-white/5 hover:bg-white/5 sm:gap-3"
    >
      {/* DRAG HANDLE */}
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 cursor-grab touch-none text-gray-500 transition hover:text-cyan-400 active:cursor-grabbing"
        aria-label={`Drag ${track.title} to reorder`}
      >
        <GripVertical size={18} />
      </button>

      {/* THUMBNAIL */}
      <img
        src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
        alt={track.title}
        className="h-10 w-10 shrink-0 rounded-lg object-cover sm:h-11 sm:w-11"
      />

      {/* TRACK DETAILS */}
      <button
        onClick={onPlay}
        className="min-w-0 flex-1 text-left"
      >
        <p className="truncate text-xs font-medium text-white sm:text-sm">
          {track.title}
        </p>

        <p className="truncate text-[11px] text-gray-400 sm:text-xs">
          {track.artist}
        </p>
      </button>

      {/* POSITION */}
      <span className="shrink-0 text-xs text-gray-500">
        {index + 1}
      </span>

      {/* REMOVE BUTTON */}
      <button
        onClick={onRemove}
        className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
        aria-label={`Remove ${track.title} from queue`}
        title="Remove from queue"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function Queue({ onClose }) {
  const {
    tracks,
    currentTrackIndex,
    queue,
    playQueueTrack,
    removeFromQueue,
    reorderQueue,
  } = usePlayerStore();

  const currentTrack = tracks[currentTrackIndex];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = queue.findIndex(
      (track) => track.id === active.id
    );

    const newIndex = queue.findIndex(
      (track) => track.id === over.id
    );

    if (oldIndex === -1 || newIndex === -1) return;

    reorderQueue(arrayMove(queue, oldIndex, newIndex));
  };

  return (
    <div className="fixed bottom-28 left-3 right-3 z-[80] flex max-h-[calc(100dvh-9rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-2xl sm:bottom-28 sm:left-auto sm:right-5 sm:w-[360px]">

      {/* HEADER */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 p-3.5 sm:p-4">

        <div className="flex items-center gap-2">
          <ListMusic className="text-cyan-400" size={21} />

          <div>
            <h2 className="text-sm font-semibold text-white sm:text-base">
              Playing Queue
            </h2>

            <p className="text-[10px] text-gray-500 sm:text-xs">
              Manage your upcoming music
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close queue"
        >
          <X size={19} />
        </button>
      </div>

      {/* CURRENTLY PLAYING */}
      {currentTrack && (
        <div className="shrink-0 border-b border-white/10 bg-cyan-400/5 p-3.5 sm:p-4">

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-cyan-400 sm:text-xs">
            Now Playing
          </p>

          <div className="flex items-center gap-3">

            <img
              src={`https://i.ytimg.com/vi/${currentTrack.youtubeId}/default.jpg`}
              alt={currentTrack.title}
              className="h-11 w-11 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {currentTrack.title}
              </p>

              <p className="truncate text-xs text-gray-400">
                {currentTrack.artist}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

              <span className="text-[10px] font-medium text-cyan-400 sm:text-xs">
                Playing
              </span>
            </div>

          </div>
        </div>
      )}

      {/* UPCOMING SONGS */}
      <div className="min-h-0 flex-1 overflow-y-auto p-3.5 sm:p-4">

        <div className="mb-3 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 sm:text-xs">
            Next Up
          </p>

          <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-gray-400 sm:text-xs">
            {queue.length} songs
          </span>
        </div>

        {queue.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-9 text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
              <Music2 size={27} className="text-gray-500" />
            </div>

            <p className="mt-3 text-sm font-medium text-gray-300">
              Your queue is empty
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Add songs to keep the music going.
            </p>

          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={queue.map((track) => track.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-1">
                {queue.map((track, index) => (
                  <SortableTrack
                    key={track.id}
                    track={track}
                    index={index}
                    onPlay={() => playQueueTrack(index)}
                    onRemove={() => removeFromQueue(track.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}

      </div>

      {/* FOOTER */}
      {queue.length > 0 && (
        <div className="shrink-0 border-t border-white/10 px-4 py-2.5">
          <p className="text-center text-[10px] text-gray-500">
            Drag songs using the handle to rearrange your queue.
          </p>
        </div>
      )}

    </div>
  );
}