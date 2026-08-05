import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Home,
  Send,
  Settings,
  Wallet,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const transfers = [
  { name: 'Transfer to Ahmed K.', date: 'Today, 10:24', amount: '- 1,250.00', out: true },
  { name: 'Received from Sara M.', date: 'Yesterday', amount: '+ 3,400.00', out: false },
  { name: 'Transfer to Cairo, EG', date: 'Mar 12', amount: '- 890.00', out: true },
]

const rates = [
  { code: "USD", name: "US Dollar", value: "1" },
  { code: "SAR", name: "Saudi Ryal", value: "3.75" },
  { code: "YER", name: "Yemeni Ryal", value: "1545" },
];

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[300px] rounded-[2.75rem] bg-foreground p-2.5 shadow-2xl shadow-primary/20',
        className,
      )}
      role="img"
      aria-label="ALNAQEEB mobile app home screen showing account balance, recent transfers and live exchange rates"
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-background">
        {/* status bar */}
        <div className="flex items-center justify-between px-6 pt-4 pb-2 text-[10px] font-semibold text-foreground">
          <span>9:41</span>
          <span className="absolute top-3 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2.5 rounded-sm bg-foreground/70" />
            <span className="inline-block h-2.5 w-4 rounded-sm bg-foreground/70" />
          </span>
        </div>

        <div className="px-4 pb-4">
          {/* balance card */}
          <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
            <p className="text-[10px] tracking-wide opacity-80">Available balance</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">SAR 18,420.60</p>
            <p className="mt-3 text-[10px] opacity-80">Account •••• 4821</p>
          </div>

          {/* actions */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-[11px] font-semibold text-brand-foreground">
              <Send className="size-3.5" />
              Send Money
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2.5 text-[11px] font-semibold text-foreground">
              <Wallet className="size-3.5" />
              Exchange
            </span>
          </div>

          {/* transfers */}
          <p className="mt-5 text-[11px] font-semibold text-foreground">Recent transfers</p>
          <ul className="mt-2 grid gap-2.5">
            {transfers.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'inline-flex size-7 shrink-0 items-center justify-center rounded-full',
                    item.out ? 'bg-secondary text-primary' : 'bg-brand-soft text-brand',
                  )}
                >
                  {item.out ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownLeft className="size-3.5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[10px] font-semibold text-foreground">
                    {item.name}
                  </span>
                  <span className="block text-[9px] text-muted-foreground">{item.date}</span>
                </span>
                <span
                  className={cn(
                    'text-[10px] font-semibold tabular-nums',
                    item.out ? 'text-foreground' : 'text-brand',
                  )}
                >
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>

          {/* rates */}
          <p className="mt-5 text-[11px] font-semibold text-foreground">Live exchange rates to USD</p>
          <ul className="mt-2 divide-y divide-border rounded-xl border border-border">
            {rates.map((rate) => (
              <li key={rate.code} className="flex items-center justify-between px-3 py-2">
                <span>
                  <span className="block text-[10px] font-semibold text-foreground">
                    {rate.code}
                  </span>
                  <span className="block text-[9px] text-muted-foreground">{rate.name}</span>
                </span>
                <span className="text-[10px] font-semibold text-foreground tabular-nums">
                  {rate.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* tab bar */}
        <div className="flex items-center justify-around border-t border-border bg-secondary px-4 py-3">
          <Home className="size-4 text-primary" />
          <Send className="size-4 text-muted-foreground" />
          <CreditCard className="size-4 text-muted-foreground" />
          <Settings className="size-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}
