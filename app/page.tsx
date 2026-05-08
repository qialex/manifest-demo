import { Classifier } from '@/components/classifier'
import { CategoryLegend } from '@/components/category-legend'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Immigration Note Classifier
          </h1>
          <p className="mt-2 text-muted-foreground">
            AI-powered classification for immigration case notes
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <Classifier />
          <aside>
            <CategoryLegend />
          </aside>
        </div>
      </div>
    </main>
  )
}
