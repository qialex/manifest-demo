import { z } from 'zod'

export const noteInputSchema = z.object({
  note: z
    .string()
    .min(1, 'Note cannot be empty')
    .max(1000, 'Note cannot exceed 1000 characters'),
})

export type NoteInput = z.infer<typeof noteInputSchema>

export const classificationSchema = z.object({
  category_id: z
    .number()
    .int()
    .min(0)
    .max(5)
    .describe(
      'The category ID (1-5) that best matches the note content, or 0 if the note does not fit any category'
    ),
})

export type Classification = z.infer<typeof classificationSchema>

export interface ClassifiedNote {
  id: string
  note: string
  categoryId: number
  categoryName: string
  timestamp: Date
}
