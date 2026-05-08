export const CATEGORIES = {
  0: {
    id: 0,
    name: 'Unclassified',
    description: 'Notes that do not fit into any predefined immigration category.',
  },
  1: {
    id: 1,
    name: 'Personal information',
    description:
      'Passport, date of birth, nationality, marital status, family details, address history, and basic biographical information.',
  },
  2: {
    id: 2,
    name: 'Education and professional experience',
    description:
      'Degrees, transcripts, certifications, employment history, job titles, duties, resume, professional licenses, and achievements.',
  },
  3: {
    id: 3,
    name: 'Immigration and travel history',
    description:
      'Prior U.S. visas, entries and exits, visa refusals, overstays, previous immigration petitions, deportation/removal history, and travel to other countries.',
  },
  4: {
    id: 4,
    name: 'Financial and sponsorship information',
    description:
      'Bank statements, income, assets, tax records, employer support, family sponsor documents, affidavits of support, and ability to cover expenses.',
  },
  5: {
    id: 5,
    name: 'Eligibility, purpose, and risk factors',
    description:
      'Purpose of the visa, ties to home country, criminal history, medical issues, security concerns, intent to return or immigrate, and consistency of the overall case.',
  },
} as const

export type CategoryId = keyof typeof CATEGORIES
export type Category = (typeof CATEGORIES)[CategoryId]

export function getCategoryById(id: number): Category {
  if (id in CATEGORIES) {
    return CATEGORIES[id as CategoryId]
  }
  return CATEGORIES[0]
}

export function getCategoriesPrompt(): string {
  return Object.values(CATEGORIES)
    .filter((c) => c.id !== 0)
    .map((c) => `Category ${c.id}: ${c.name}\nDescription: ${c.description}`)
    .join('\n\n')
}
