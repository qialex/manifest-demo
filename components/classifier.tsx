'use client'

import { useState, useCallback } from 'react'
import { NoteForm } from './note-form'
import { NotesList } from './notes-list'
import { getCategoryById } from '@/lib/categories'
import type { ClassifiedNote, Classification } from '@/lib/schemas'

export function Classifier() {
  const [notes, setNotes] = useState<ClassifiedNote[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async (note: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/classify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ note }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to classify note')
      }

      if (!response.body) {
        throw new Error('No response body')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
      }

      // Parse the accumulated JSON response
      let classification: Classification
      try {
        classification = JSON.parse(accumulated)
      } catch {
        // Default to unclassified if parsing fails
        classification = { category_id: 0 }
      }

      const category = getCategoryById(classification.category_id)

      const classifiedNote: ClassifiedNote = {
        id: crypto.randomUUID(),
        note,
        categoryId: classification.category_id,
        categoryName: category.name,
        timestamp: new Date(),
      }

      setNotes((prev) => [classifiedNote, ...prev])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="note-input-heading">
        <h2 id="note-input-heading" className="sr-only">
          Note Input
        </h2>
        <NoteForm onSubmit={handleSubmit} isLoading={isLoading} />
        {error && (
          <div
            className="mt-4 rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
            role="alert"
          >
            {error}
          </div>
        )}
      </section>

      <section aria-labelledby="classified-notes-heading">
        <h2
          id="classified-notes-heading"
          className="mb-4 text-lg font-semibold text-foreground"
        >
          Classification Results
        </h2>
        <NotesList notes={notes} />
      </section>
    </div>
  )
}
