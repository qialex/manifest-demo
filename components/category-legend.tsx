import { CATEGORIES } from '@/lib/categories'

export function CategoryLegend() {
  const categories = Object.values(CATEGORIES)

  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        Classification Categories
      </h3>
      <ul className="flex flex-col gap-2" aria-label="Category descriptions">
        {categories.map((category) => (
          <li key={category.id} className="text-xs">
            <span className="font-medium text-foreground">
              {category.id}. {category.name}
            </span>
            {category.id !== 0 && (
              <span className="text-muted-foreground">
                {' '}&mdash; {category.description}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
