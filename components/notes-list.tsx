'use client'

import { ClassifiedNote } from '@/lib/schemas'

interface NotesListProps {
  notes: ClassifiedNote[]
}

function getCategoryColor(categoryId: number): string {
  const colors: Record<number, string> = {
    0: 'bg-muted text-muted-foreground',
    1: 'bg-blue-100 text-blue-800',
    2: 'bg-emerald-100 text-emerald-800',
    3: 'bg-amber-100 text-amber-800',
    4: 'bg-purple-100 text-purple-800',
    5: 'bg-rose-100 text-rose-800',
  }
  return colors[categoryId] || colors[0]
}

export function NotesList({ notes }: NotesListProps) {
  if (notes.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-muted/50 p-8 text-center">
        <p className="text-muted-foreground">
          No notes classified yet. Enter a note above to get started.
        </p>
      </div>
    )
  }

  const classified = notes.filter((n) => n.categoryId !== 0)
  const unclassified = notes.filter((n) => n.categoryId === 0)

  return (
    <div className="flex flex-col gap-6">
      {classified.length > 0 && (
        <section>
          <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">
            Classified Notes ({classified.length})
          </h3>
          <ul className="flex flex-col gap-3" aria-label="Classified notes">
            {classified.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        </section>
      )}

      {unclassified.length > 0 && (
        <section>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Unclassified Notes ({unclassified.length})
          </h3>
          <ul className="flex flex-col gap-3" aria-label="Unclassified notes">
            {unclassified.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function NoteItem({ note }: { note: ClassifiedNote }) {
  return (
    <li className="rounded-lg border border-border bg-background p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <p className="flex-1 text-sm text-foreground">{note.note}</p>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${getCategoryColor(note.categoryId)}`}
        >
          {note.categoryName}
        </span>
      </div>
      <time
        className="mt-2 block text-xs text-muted-foreground"
        dateTime={note.timestamp.toISOString()}
      >
        {note.timestamp.toLocaleString()}
      </time>
    </li>
  )
}
