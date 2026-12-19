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
    <div>
      <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filtrer par catégorie"
          className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:gap-8 lg:overflow-visible lg:px-0"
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
                  'group relative inline-flex shrink-0 items-center gap-1.5 pb-2 pt-1 font-display text-[12px] font-bold uppercase tracking-[0.18em] transition-colors',
                  active ? 'text-carbon' : 'text-slate-400 hover:text-carbon',
                )}
              >
                {option === 'All' ? 'Tout' : CATEGORY_LABELS[option]}
                {option !== 'All' ? (
                  <span
                    className={cn(
                      'text-[10px] font-semibold tracking-normal',
                      active ? 'text-gold-700' : 'text-slate-400',
                    )}
                  >
                    {counts[option]}
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold-500 transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50',
                  )}
                />
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-64 lg:shrink-0">
          <label htmlFor="fleet-search" className="sr-only">
            Rechercher un véhicule
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            id="fleet-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Rechercher un modèle…"
            className="h-10 w-full border-b border-slate-900/20 bg-transparent pl-6 pr-8 text-sm text-carbon transition-colors placeholder:text-slate-400 focus:border-gold-500 [&::-webkit-search-cancel-button]:hidden"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-0 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-slate-400 transition-colors hover:text-carbon"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 py-3 text-xs">
        <p className="text-slate-500" aria-live="polite">
          Affichage de <span className="font-semibold text-carbon">{resultCount}</span> sur{' '}
          <span className="font-semibold text-carbon">{totalCount}</span> véhicules
        </p>

        {isFiltered ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-gold-700 transition-colors hover:text-carbon"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Réinitialiser les filtres
          </button>
        ) : null}
      </div>
    </div>
  )
}
