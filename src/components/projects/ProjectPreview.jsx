import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CreditCard,
  LayoutDashboard,
  PieChart,
  Play,
  Receipt,
  Search,
  Settings,
  SlidersHorizontal,
  Star,
  TrendingUp,
  Wallet,
} from 'lucide-react'

const POSTERS = [
  { label: 'Sci-Fi', tone: 'from-violet-700/70 via-indigo-950 to-ink-3', score: '8.4' },
  { label: 'Thriller', tone: 'from-fuchsia-800/60 via-ink-4 to-ink-3', score: '7.9' },
  { label: 'Drama', tone: 'from-indigo-700/70 via-ink-4 to-ink-3', score: '8.1' },
  { label: 'Action', tone: 'from-purple-800/60 via-slate-900 to-ink-3', score: '7.6' },
  { label: 'Documentary', tone: 'from-blue-800/60 via-ink-4 to-ink-3', score: '8.7' },
]

const BARS = [42, 68, 54, 78, 62, 88, 70, 52, 74, 60, 86, 66]
const TRANSACTIONS = [
  { label: 'Groceries', amount: '− 18,400', icon: Receipt },
  { label: 'Freelance', amount: '+ 85,000', icon: ArrowDownLeft },
  { label: 'Transport', amount: '− 6,200', icon: ArrowUpRight },
]

function StreamoraPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-2">
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-violet-glow/30 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-electric/20 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-6 lg:p-7">
        {/* App header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-paper uppercase sm:text-[11px]">
              Streamora
            </span>
          </div>
          <div className="hidden items-center gap-4 font-mono text-[9px] tracking-[0.14em] text-ash-2 uppercase sm:flex">
            <span className="text-paper/85">Home</span>
            <span>Movies</span>
            <span>Plans</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ash">
              <Search className="h-3 w-3" />
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet/25 text-[8px] font-semibold text-paper">
              SA
            </span>
          </div>
        </div>

        {/* Cinematic billboard */}
        <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-violet-950/80 via-ink-3 to-ink-2 p-4 sm:my-4 sm:p-6">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(139,92,246,0.32),transparent_60%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 -bottom-14 h-44 w-44 rounded-full border border-violet/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-4 -bottom-20 h-44 w-44 rounded-full border border-white/[0.06]"
            aria-hidden="true"
          />
          <div className="relative flex h-full flex-col justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-violet/30 bg-violet/15 px-2.5 py-0.5 font-mono text-[8px] tracking-[0.2em] text-violet-soft uppercase">
                Popular
              </span>
              <span className="font-mono text-[8px] tracking-[0.16em] text-ash-2 uppercase">
                TMDB catalog
              </span>
            </div>
            <div className="max-w-[70%]">
              <p className="font-display text-[clamp(1rem,2.4vw,1.65rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-paper">
                Discover your next favourite.
              </p>
              <p className="mt-1.5 hidden text-[10px] leading-[1.6] text-ash sm:block">
                Browse titles, filter by genre, and open detailed movie pages.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet px-3 py-1 text-[9px] font-medium text-white">
                <Play className="h-2.5 w-2.5 fill-current" />
                Details
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[9px] text-paper/85">
                <SlidersHorizontal className="h-2.5 w-2.5" />
                Filter by genre
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-[9px] text-ash sm:inline-flex">
                <CreditCard className="h-2.5 w-2.5" />
                Plans
              </span>
            </div>
          </div>
        </div>

        {/* Poster row */}
        <div className="flex gap-2 sm:gap-2.5">
          {POSTERS.map((poster) => (
            <div
              key={poster.label}
              className={`relative flex h-14 min-w-0 flex-1 flex-col justify-end overflow-hidden rounded-md border border-white/[0.08] bg-gradient-to-br ${poster.tone} p-1.5 sm:h-16 sm:p-2`}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent"
                aria-hidden="true"
              />
              <span className="relative flex items-center gap-0.5 font-mono text-[7px] tracking-[0.1em] text-violet-soft uppercase">
                <Star className="h-2 w-2 fill-current" />
                {poster.score}
              </span>
              <span className="relative truncate font-display text-[8px] font-medium text-paper/90 sm:text-[9px]">
                {poster.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SpendlyPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-2">
      <div
        className="pointer-events-none absolute -top-20 -left-10 h-64 w-64 rounded-full bg-electric/20 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-56 w-56 rounded-full bg-violet-glow/20 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative flex h-full gap-2.5 p-3 sm:gap-3 sm:p-5 lg:p-6">
        {/* Sidebar */}
        <div className="hidden w-[26%] shrink-0 flex-col justify-between rounded-xl border border-white/[0.07] bg-ink-3/70 p-3 sm:flex">
          <div>
            <div className="flex items-center gap-1.5 border-b border-white/[0.06] pb-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet/20 text-violet-soft">
                <Wallet className="h-3 w-3" />
              </span>
              <span className="font-display text-[10px] font-semibold tracking-[0.12em] text-paper">
                Spendly
              </span>
            </div>
            <div className="mt-3 space-y-1">
              {[
                { label: 'Dashboard', icon: LayoutDashboard, active: true },
                { label: 'Transactions', icon: Receipt },
                { label: 'Analytics', icon: PieChart },
                { label: 'Settings', icon: Settings },
              ].map(({ label, icon: Icon, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[9px] ${
                    active
                      ? 'bg-violet/15 text-paper'
                      : 'text-ash-2'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-violet/20 bg-violet/[0.07] p-2">
            <p className="font-mono text-[7px] tracking-[0.16em] text-ash-2 uppercase">
              Monthly budget
            </p>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-violet to-electric" />
            </div>
            <p className="mt-1 font-mono text-[8px] text-violet-soft">64% used</p>
          </div>
        </div>

        {/* Main workspace */}
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-xl border border-white/[0.07] bg-ink/60 p-3 sm:gap-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <div className="flex items-center gap-1.5 sm:hidden">
              <Wallet className="h-3.5 w-3.5 text-violet-soft" />
              <span className="font-display text-[10px] font-semibold text-paper">Spendly</span>
            </div>
            <p className="hidden font-display text-[11px] font-medium text-paper sm:block">
              Overview
            </p>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-violet/25 bg-violet/10 px-2 py-0.5 font-mono text-[8px] tracking-[0.1em] text-violet-soft">
                NGN · USD · GBP
              </span>
              <Bell className="hidden h-3 w-3 text-ash-2 sm:block" />
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Balance', value: '₦ 248,500', icon: Wallet },
              { label: 'Income', value: '+ ₦ 420,000', icon: ArrowDownLeft },
              { label: 'Expenses', value: '− ₦ 171,500', icon: ArrowUpRight },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate font-mono text-[7px] tracking-[0.12em] text-ash-2 uppercase">
                    {label}
                  </span>
                  <Icon className="h-2.5 w-2.5 shrink-0 text-violet-soft" />
                </div>
                <p className="mt-1.5 truncate font-display text-[9px] font-medium text-paper sm:text-[10px]">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Chart + activity */}
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.35fr_1fr]">
            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] tracking-[0.12em] text-ash-2 uppercase">
                  Income vs. Expenses
                </span>
                <TrendingUp className="h-3 w-3 text-violet-soft" />
              </div>
              <div className="mt-2 flex items-end gap-[3px]">
                {BARS.map((height, i) => (
                  <div key={i} className="flex flex-1 flex-col justify-end gap-[2px]">
                    <div
                      className="w-full rounded-t-[2px] bg-violet/70"
                      style={{ height: `${height * 0.34}px` }}
                    />
                    <div
                      className="w-full rounded-t-[2px] bg-electric/35"
                      style={{ height: `${height * 0.2}px` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-3 font-mono text-[7px] text-ash-2">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" /> Income
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric/60" /> Expenses
                </span>
              </div>
            </div>

            <div className="hidden flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5 sm:flex">
              <span className="font-mono text-[8px] tracking-[0.12em] text-ash-2 uppercase">
                Recent activity
              </span>
              <div className="mt-1 space-y-2">
                {TRANSACTIONS.map(({ label, amount, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between gap-1">
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-violet/15 text-violet-soft">
                        <Icon className="h-2.5 w-2.5" />
                      </span>
                      <span className="truncate text-[8px] text-ash">{label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[8px] text-paper/80">{amount}</span>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[7px] tracking-[0.12em] text-violet-soft/70 uppercase">
                Local-first storage
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectPreview({ variant }) {
  const label =
    variant === 'spendly'
      ? 'Preview of the Spendly personal finance dashboard'
      : 'Preview of the Streamora movie discovery interface'

  return (
    <div role="img" aria-label={label} className="h-full w-full min-w-0">
      {variant === 'spendly' ? <SpendlyPreview /> : <StreamoraPreview />}
    </div>
  )
}
