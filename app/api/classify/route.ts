import { streamText, Output } from 'ai'
import { classificationSchema, noteInputSchema } from '@/lib/schemas'
import { getCategoriesPrompt } from '@/lib/categories'

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validation = noteInputSchema.safeParse(body)

    if (!validation.success) {
      return Response.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      )
    }

    const { note } = validation.data
    const categoriesPrompt = getCategoriesPrompt()

    const result = streamText({
      model: 'openai/gpt-4o',
      prompt: `You are an immigration law assistant that classifies lawyer notes into predefined categories.

Available categories:
${categoriesPrompt}

Instructions:
- Analyze the note content carefully
- Return the category_id (1-5) that best matches the note
- If the note does not clearly fit any category, return category_id: 0 (Unclassified)
- Only return the JSON object with category_id

Note to classify:
"${note}"`,
      output: Output.object({
        schema: classificationSchema,
      }),
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error('Classification error:', error)
    return Response.json(
      { error: 'Failed to classify note' },
      { status: 500 }
    )
  }
}
