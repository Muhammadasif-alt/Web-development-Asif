"use client";

import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";

import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";
import { StartProjectButton } from "@/components/site/start-project";

/* Order: Home, About, Services (dropdown), then the rest. */
const LINKS_BEFORE_SERVICES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
] as const;

const LINKS_AFTER_SERVICES = [
  { label: "Work", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;


/** Site header — shadcn NavigationMenu (Services dropdown) + Sheet mobile menu. */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <Logo />

        <NavigationMenu className="hidden lg:flex" viewport={false}>
          <NavigationMenuList>
            {LINKS_BEFORE_SERVICES.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "text-[15px] font-semibold text-teal")}>
                  <Link href={l.href}>{l.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-[15px] font-semibold text-teal">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[560px] gap-1 p-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <NavigationMenuLink asChild>
                        <Link href={`/services/${s.slug}`} className="flex-row items-start gap-3 p-3">
                          <s.icon className="mt-0.5 size-5 shrink-0 text-mint" />
                          <span>
                            <span className="block text-sm font-semibold text-teal">{s.name}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                              {s.tagline}
                            </span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services"
                        className="flex-row items-center gap-2 p-3 text-sm font-semibold text-teal"
                      >
                        All services <ArrowRight className="size-4 text-mint" />
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {LINKS_AFTER_SERVICES.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "text-[15px] font-semibold text-teal")}>
                  <Link href={l.href}>{l.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <StartProjectButton className="hidden bg-teal font-semibold text-white hover:bg-teal-deep sm:inline-flex">Start a project <ArrowRight /></StartProjectButton>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-6 text-teal" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm bg-white">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 overflow-y-auto px-4 pb-6" aria-label="Mobile">
                {LINKS_BEFORE_SERVICES.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <Link
                      href={l.href}
                      className="rounded-md px-2 py-2.5 text-base font-semibold text-teal hover:bg-mist"
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                <p className="px-2 pt-3 text-xs font-bold tracking-[0.18em] text-mint uppercase">
                  Services
                </p>
                {SERVICES.map((s) => (
                  <SheetClose asChild key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 rounded-md px-2 py-2.5 text-base font-semibold text-teal hover:bg-mist"
                    >
                      <s.icon className="size-5 text-mint" /> {s.name}
                    </Link>
                  </SheetClose>
                ))}
                <Separator className="my-3" />
                {LINKS_AFTER_SERVICES.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <Link
                      href={l.href}
                      className="rounded-md px-2 py-2.5 text-base font-semibold text-teal hover:bg-mist"
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                <Separator className="my-3" />
                <SheetClose asChild>
                  <StartProjectButton className="mt-1 w-full bg-teal font-semibold text-white hover:bg-teal-deep">Start a project <ArrowRight /></StartProjectButton>
                </SheetClose>
                <a
                  href={`mailto:${SITE.email}`}
                  className="px-2 pt-3 text-sm font-medium text-muted-foreground"
                >
                  {SITE.email}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
