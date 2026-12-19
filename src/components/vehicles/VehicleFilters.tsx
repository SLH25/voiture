import { RotateCcw, Search, X } from 'lucide-react'
import { CATEGORY_LABELS, VEHICLE_CATEGORIES } from '@/data/vehicles'
import { getCategoryCounts, type CategoryFilter } from '@/lib/vehicles'
import { cn } from '@/utils/cn'

interface VehicleFiltersProps {
  category: CategoryFilter
  search: string
  resultCount: number
  totalCount: number
  onCategoryChange: (category: CategoryFilter) => void
  onSearchChange: (value: string) => void
  onReset: () => void
}

const options: CategoryFilter[] = ['All', ...VEHICLE_CATEGORIES]

export function VehicleFilters({
  category,
  search,
  resultCount,
  totalCount,
  onCategoryChange,
  onSearchChange,
  onReset,
}: VehicleFiltersProps) {
  const counts = getCategoryCounts()
  const isFiltered = category !== 'All' || search.trim().length > 0

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-card sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filtrer par catégorie"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
        >
          {options.map((option) => {
            const active = option === category
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(option)}
                className={cn(
                  'inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-navy-800 text-white shadow-nav'
                    : 'bg-navy-50/70 text-navy-800 hover:bg-navy-100',
                )}
              >
                {option === 'All' ? 'Tout' : CATEGORY_LABELS[option]}
                {option !== 'All' ? (
                  <span
                    className={cn(
                      'ml-2 text-xs font-bold',
                      active ? 'text-gold-300' : 'text-slate-400',
                    )}
                  >
                    {counts[option]}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <label htmlFor="fleet-search" className="sr-only">
            Rechercher un véhicule
          </label>
          <input
            id="fleet-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Rechercher une marque ou un modèle…"
            className="h-11 w-full rounded-full border border-slate-200 bg-white pl-10 pr-10 text-sm text-navy-900 transition-colors placeholder:text-slate-400 focus:border-navy-500 [&::-webkit-search-cancel-button]:hidden"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy-900"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
        <p className="text-slate-600" aria-live="polite">
          Affichage de <span className="font-bold text-navy-900">{resultCount}</span> sur{' '}
          <span className="font-bold text-navy-900">{totalCount}</span> véhicules
        </p>

        {isFiltered ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Réinitialiser les filtres
          </button>
        ) : null}
      </div>
    </div>
  )
}
