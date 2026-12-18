// Watermelon UI navigation-7 (npx shadcn add https://registry.watermelon.sh/r/navigation-7.json), with Vyas Law content.
// Kept from the original: the floating pill, the menu toggle, the anchored popover with its four-column mega menu and
// featured card, and the mobile button. Changed: demo links became the site's routes; the account dropdown (the site has
// no accounts) became the consultation button; the search icon opens the searchable Resources page.
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Landmark,
  Phone,
  Clock,
  Languages,
  Menu,
  X,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { A } from "@/lib/router";
import { firm } from "@/data/firm";
import { areas } from "@/data/areas";
import { areaPath } from "@/data/routes";

const firmLinks = [
  { to: "/about", label: "The firm" },
  { to: "/attorney/trupti-vyas", label: "Trupti Vyas" },
  { to: "/resources", label: "Help and resources" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

const linkClass =
  "text-sm font-medium tracking-tight text-neutral-500 no-underline transition-colors hover:text-neutral-900 aria-[current=page]:text-primary dark:text-neutral-400 dark:hover:text-neutral-50";

export function Navigation7() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setIsOpen(false), [pathname]);
  const current = (to: string) => (pathname === to ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 w-full py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 sm:px-6">
        {/* Navigation Wrapper with Anchor */}
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverAnchor asChild>
            {/* Floating Navbar Pill */}
            <div className="flex h-16 w-full items-center justify-between gap-2 rounded-full border border-neutral-200 bg-white pr-2 shadow-lg sm:pr-4 md:w-5xl lg:w-4xl dark:border-neutral-800 dark:bg-neutral-950">
              <div className="flex items-center gap-2 pl-3 sm:pl-4">
                {/* Toggle Button */}
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-xl text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    {isOpen ? (
                      <X className="size-5" />
                    ) : (
                      <Menu className="size-5" />
                    )}
                    <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
                  </Button>
                </PopoverTrigger>

                {/* Logo Section */}
                <A to="/" className="flex items-baseline gap-2 no-underline">
                  <span className="font-serif text-[1.75rem] leading-none tracking-[-0.02em] text-neutral-900 dark:text-white">
                    Vyas Law
                  </span>
                  <span className="hidden text-xs text-neutral-500 lg:inline">
                    {firm.address.city}, Ontario
                  </span>
                </A>
              </div>

              {/* Action Icons Section */}
              <div className="flex items-center gap-2">
                {/* Search Icon - Desktop Only */}
                <div className="hidden lg:block">
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                  >
                    <A to="/resources" aria-label="Search help and resources">
                      <Search className="size-4.5" />
                    </A>
                  </Button>
                </div>
                <a
                  href={`tel:${firm.phoneTel}`}
                  className="tnum hidden items-center gap-2 px-2 text-sm font-medium text-neutral-700 no-underline xl:flex"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {firm.phone}
                </a>
                <Button asChild className="h-10 rounded-full px-5 text-sm">
                  <A to="/consultation">
                    <span className="sm:hidden">Book</span>
                    <span className="hidden sm:inline">Book a consultation</span>
                  </A>
                </Button>
              </div>
            </div>
          </PopoverAnchor>

          <PopoverContent
            align="center"
            sideOffset={20}
            aria-label="Site menu"
            className={cn(
              "max-h-[82dvh] w-xs max-w-none overflow-y-auto overscroll-contain rounded-2xl border border-neutral-200 bg-white p-0 shadow-none ring-0 sm:w-2xl dark:border-neutral-800 dark:bg-neutral-950",
              "lg:w-[calc(100vw-3rem)] lg:max-w-5xl lg:rounded-[2.5rem] lg:shadow-lg",
            )}
          >
            <nav aria-label="Main" className="mx-auto grid w-full max-w-none grid-cols-1 gap-0 px-8 py-6 lg:max-w-5xl lg:grid-cols-4 lg:px-10 lg:py-10 dark:divide-neutral-900">
              {/* Column 1 */}
              <div className="flex flex-col pb-8 lg:pr-8 lg:pb-0">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900">
                  <Landmark className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
                </div>
                <h4 className="mb-1 text-sm font-medium text-neutral-900 dark:text-neutral-50">
                  Six areas of law, one office
                </h4>
                <p className="mb-3 text-sm tracking-tight text-neutral-500 dark:text-neutral-400">
                  A Brampton law firm. If your matter spans more than one area, say so when you call.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    asChild
                    variant="outline"
                    className="h-7 gap-1.5 rounded-full px-3 text-xs text-neutral-700 dark:text-neutral-300"
                  >
                    <a href={`tel:${firm.phoneTel}`} className="no-underline">
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-7 gap-1.5 rounded-full px-3 text-xs text-neutral-700 dark:text-neutral-300"
                  >
                    <A to="/contact" className="no-underline">
                      <Clock className="h-3.5 w-3.5" />
                      Hours
                    </A>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-7 gap-1.5 rounded-full px-3 text-xs text-neutral-700 dark:text-neutral-300"
                  >
                    <A to="/attorney/trupti-vyas" className="no-underline">
                      <Languages className="h-3.5 w-3.5" />
                      3 languages
                    </A>
                  </Button>
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-3 border-t border-neutral-100 py-8 lg:border-t-0 lg:border-l lg:py-0 lg:pl-8 dark:border-neutral-900">
                <h4 className="mb-1 text-xs text-neutral-400 uppercase dark:text-neutral-500">
                  <A to="/practice-areas" className="no-underline hover:text-neutral-900">Practice areas</A>
                </h4>
                {areas.map((a) => (
                  <A key={a.id} to={areaPath(a.id)} aria-current={current(areaPath(a.id))} className={linkClass}>
                    {a.name}
                  </A>
                ))}
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-3 border-t border-neutral-100 py-8 lg:border-t-0 lg:border-l lg:py-0 lg:pl-8 dark:border-neutral-900">
                <h4 className="mb-1 text-xs text-neutral-400 uppercase dark:text-neutral-500">
                  The firm
                </h4>
                {firmLinks.map((l) => (
                  <A key={l.to} to={l.to} aria-current={current(l.to)} className={linkClass}>
                    {l.label}
                  </A>
                ))}
              </div>

              {/* Column 4 */}
              <div className="flex flex-col border-t border-neutral-100 py-8 lg:border-t-0 lg:border-l lg:py-0 lg:pl-8 dark:border-neutral-900">
                <h4 className="mb-4 text-xs text-neutral-400 uppercase dark:text-neutral-500">
                  Featured
                </h4>
                <A
                  to="/resources/closing-costs"
                  className="group relative flex h-full min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl p-6 no-underline ring ring-primary/50 transition-all"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent group-hover:opacity-100 dark:from-primary/10" />
                  <div className="absolute inset-0 -z-10 bg-neutral-100 dark:bg-neutral-900" />

                  <div>
                    <Badge
                      variant="outline"
                      className="mb-3 border-primary bg-white text-primary dark:border-primary dark:bg-neutral-950 dark:text-primary"
                    >
                      Free tool
                    </Badge>
                    <h4 className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                      Land transfer tax estimator
                    </h4>
                    <p className="text-sm tracking-tight text-neutral-600 dark:text-neutral-400">
                      Work out Ontario and Toronto land transfer tax, band by band, before you sign.
                    </p>
                  </div>

                  <div className="mt-4 flex items-center text-sm font-medium text-primary dark:text-primary">
                    Try the estimator{" "}
                    <ArrowUpRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </A>
              </div>
            </nav>

            {/* Mobile Button Collection */}
            <div className="px-6 pb-8 lg:hidden">
              <Button asChild className="w-full rounded-xl bg-primary py-6 text-white shadow-lg shadow-primary/20 hover:bg-primary dark:bg-primary dark:hover:bg-primary">
                <A to="/consultation">Book a consultation</A>
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
