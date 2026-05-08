'use client'

import { useState } from 'react'
import { noteInputSchema } from '@/lib/schemas'

interface NoteFormProps {
  onSubmit: (note: string) => Promise<void>
  isLoading: boolean
}

export function NoteForm({ onSubmit, isLoading }: NoteFormProps) {
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)

  const characterCount = note.length
  const isOverLimit = characterCount > 1000

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const validation = noteInputSchema.safeParse({ note })
    if (!validation.success) {
      setError(validation.error.errors[0].message)
      return
    }

    await onSubmit(note)
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="note"
          className="text-sm font-medium text-foreground"
        >
          Note
        </label>
        <textarea
          id="note"
          name="note"
          value={note}
          onChange={(e) => {
            setNote(e.target.value)
            setError(null)
          }}
          disabled={isLoading}
          placeholder="Enter your immigration case note here..."
          className="min-h-[120px] w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
          aria-describedby="note-help note-error character-count"
        />
        <div className="flex items-center justify-between">
          <p
            id="note-help"
            className="text-xs text-muted-foreground"
          >
            Describe the client information or case detail to classify.
          </p>
          <p
            id="character-count"
            className={`text-xs ${isOverLimit ? 'text-destructive font-medium' : 'text-muted-foreground'}`}
          >
            {characterCount}/1000
          </p>
        </div>
        {error && (
          <p id="note-error" className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isLoading || note.trim().length === 0 || isOverLimit}
        className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <svg
              className="mr-2 h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Classifying...
          </>
        ) : (
          'Classify Note'
        )}
      </button>
    </form>
  )
}
