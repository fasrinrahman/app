import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  Phone,
  Printer,
  Sparkles,
} from "lucide-react";

import { BUSINESS, FAQ, SERVICES, TESTIMONIALS, WHY_US } from "@/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

const encode = (s) => encodeURIComponent(s);

const IconPill = ({ icon: Icon, label }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/55 px-3 py-1 text-sm text-slate-800 shadow-sm backdrop-blur-xl">
    <Icon className="h-4 w-4 text-[color:var(--brand-blue)]" />
    <span className="font-medium">{label}</span>
  </div>
);

export default function Home() {
  const topServices = useMemo(() => SERVICES.slice(0, 6), []);

  const callHref = `tel:${BUSINESS.phoneDisplay.replace(/\s+/g, "")}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encode(
    BUSINESS.locationCode,
  )}`;

  return (
    <main className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Decorative layer */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-72 w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(11,61,141,0.18),rgba(11,61,141,0)_65%)] blur-2xl" />
          <div className="absolute -bottom-24 right-[-10rem] h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(247,164,15,0.26),rgba(247,164,15,0)_60%)] blur-2xl" />
          <svg
            className="absolute bottom-0 left-0 w-full opacity-70"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,80 C240,10 480,130 720,60 C960,-10 1200,120 1440,50 L1440,120 L0,120 Z"
              fill="rgba(11,61,141,0.10)"
            />
            <path
              d="M0,92 C260,40 520,122 760,78 C980,38 1240,112 1440,72 L1440,120 L0,120 Z"
              fill="rgba(247,164,15,0.10)"
            />
          </svg>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-10 sm:pt-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <IconPill icon={BadgeCheck} label="Trusted in Beruwala" />
                <IconPill icon={Printer} label="Modern equipment" />
                <IconPill icon={Sparkles} label="Design + Print" />
              </div>

              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {BUSINESS.headline}
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-700 sm:text-lg">
                {BUSINESS.shortIntro}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-[color:var(--brand-blue)] text-white shadow-sm transition-colors hover:bg-[color:var(--brand-blue-600)]"
                >
                  <a href={callHref}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-slate-200 bg-white/70 backdrop-blur-xl transition-colors hover:bg-white"
                >
                  <a href={directionsHref} target="_blank" rel="noreferrer">
                    <MapPin className="mr-2 h-4 w-4 text-[color:var(--brand-amber)]" />
                    Get Directions
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="justify-start px-2 text-slate-700 hover:bg-transparent hover:text-slate-900"
                >
                  <Link to="/services">
                    View Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {WHY_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/50 bg-white/55 p-3 shadow-sm backdrop-blur-xl"
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="relative overflow-hidden border-white/60 bg-white/55 shadow-xl backdrop-blur-xl">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(247,164,15,0.35),rgba(247,164,15,0)_60%)]" />
                <CardHeader>
                  <CardTitle className="text-base text-slate-900">
                    Quick info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-slate-200/60 bg-white/70 p-4">
                    <div className="text-sm font-semibold text-slate-900">
                      {BUSINESS.name}
                    </div>
                    <div className="text-sm text-slate-600">{BUSINESS.tagline}</div>
                    <Separator className="my-3" />
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-slate-100">
                        Beruwala, Sri Lanka
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-[color:var(--brand-amber-soft)] text-slate-900"
                      >
                        Open for walk-ins
                      </Badge>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <Button
                      asChild
                      variant="outline"
                      className="justify-start border-slate-200 bg-white/75 backdrop-blur-xl hover:bg-white"
                    >
                      <a href={callHref}>
                        <Phone className="mr-2 h-4 w-4 text-[color:var(--brand-blue)]" />
                        {BUSINESS.phoneDisplay}
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="justify-start border-slate-200 bg-white/75 backdrop-blur-xl hover:bg-white"
                    >
                      <a href={directionsHref} target="_blank" rel="noreferrer">
                        <MapPin className="mr-2 h-4 w-4 text-[color:var(--brand-amber)]" />
                        {BUSINESS.locationCode}
                      </a>
                    </Button>
                  </div>

                  <div className="rounded-xl border border-slate-200/60 bg-white/70 p-4">
                    <div className="text-sm font-semibold text-slate-900">
                      Popular today
                    </div>
                    <div className="mt-3 grid gap-2">
                      {["Photocopy", "Colour Print", "Sticker Printing"].map(
                        (x) => (
                          <div
                            key={x}
                            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                          >
                            <span className="text-sm text-slate-700">{x}</span>
                            <span className="text-xs text-slate-500">Fast</span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Top services */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Our top services
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Printing, photocopying, design, and finishing — everything you need,
              with consistent quality.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="hidden border-slate-200 bg-white/70 backdrop-blur-xl hover:bg-white sm:inline-flex"
          >
            <Link to="/services">See all</Link>
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topServices.map((s) => (
            <Card
              key={s.id}
              className="group border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base text-slate-900">
                    {s.name}
                  </CardTitle>
                  <Badge
                    className="bg-slate-900 text-white"
                    style={{ backgroundColor: "var(--brand-blue)" }}
                  >
                    {s.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-slate-600">
                  {s.description}
                </p>
                <div className="mt-4">
                  <Button
                    asChild
                    variant="ghost"
                    className="px-0 text-[color:var(--brand-blue)] hover:bg-transparent hover:text-[color:var(--brand-blue-600)]"
                  >
                    <Link to="/contact">
                      Request a quote <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-14">
        <div className="rounded-3xl border border-slate-200/70 bg-white/60 p-6 shadow-sm backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--brand-amber-soft)]">
              <BadgeCheck className="h-4 w-4 text-[color:var(--brand-blue)]" />
            </span>
            Why customers choose Smart Print
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-white/50 bg-white/70 p-5 shadow-sm"
              >
                <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                <div className="mt-4 text-xs font-semibold text-slate-900">
                  {t.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              FAQ
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Quick answers — if you still need help, just call or message us.
            </p>
            <div className="mt-5 rounded-2xl border border-slate-200/70 bg-white/60 p-5 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Printer className="h-4 w-4 text-[color:var(--brand-blue)]" />
                Fast help
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Tap to call us — we’ll confirm price, timing, and what format to
                send.
              </p>
              <Button
                asChild
                className="mt-4 w-full bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
              >
                <a href={callHref}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`item-${idx}`}
                  className="rounded-2xl border border-slate-200/70 bg-white/60 px-4 backdrop-blur-xl [&:not(:first-child)]:mt-3"
                >
                  <AccordionTrigger className="text-left text-sm font-semibold text-slate-900">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-[color:var(--brand-blue)] px-6 py-10 text-white shadow-xl sm:px-10">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(247,164,15,0.45),rgba(247,164,15,0)_60%)] blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 right-[-6rem] h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),rgba(255,255,255,0)_60%)] blur-2xl" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                <Sparkles className="h-4 w-4" />
                One-stop printing partner
              </div>
              <h3 className="mt-4 text-balance text-3xl font-semibold tracking-tight">
                Visit Smart Print today
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                For photocopying, printing, sticker printing, logo design, or CV
                preparation in Beruwala — we’re ready.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="grid gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-[color:var(--brand-amber)] text-slate-900 hover:bg-[color:var(--brand-amber-600)]"
                >
                  <a href={callHref}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="bg-white/10 text-white hover:bg-white/15"
                >
                  <a href={directionsHref} target="_blank" rel="noreferrer">
                    <MapPin className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
