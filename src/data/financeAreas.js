import { Target, HandCoins, Handshake, ChartLine, ShieldCheck, RefreshCcw } from 'lucide-react'

/**
 * The six Corporate Finance Advisory areas, in display order. Words live in the `finance`
 * namespace (services.items) and, in short form, in `home` (finance.areas), in this same order.
 * `id` is also the anchor on the service page: /services/corporate-finance#finance-<id>.
 */
export const financeAreas = [
  { id: 'strategy', icon: Target },
  { id: 'capital', icon: HandCoins },
  { id: 'ma', icon: Handshake },
  { id: 'modelling', icon: ChartLine },
  { id: 'risk', icon: ShieldCheck },
  { id: 'restructuring', icon: RefreshCcw },
]

export const financeIcon = (id) => financeAreas.find((a) => a.id === id)?.icon
