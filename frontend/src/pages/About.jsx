import React from "react";
import { BadgeCheck, Clock, Globe2, HeartHandshake, MapPin } from "lucide-react";

import { BUSINESS } from "@/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const encode = (s) => encodeURIComponent(s);

export default function About() {
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encode(
    BUSINESS.locationCode,
  )}`;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            About Smart Print
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Smart Print is a reliable printing and graphic design shop in Beruwala,
            dedicated to delivering premium-quality results at competitive prices.
            We support students, professionals, and small businesses with fast,
            affordable, and friendly service.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                  <BadgeCheck className="h-5 w-5 text-[color:var(--brand-blue)]" />
                  Quality work
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-600">
                Clean prints, sharp design, and finishing that looks professional.
              </CardContent>
            </Card>

            <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                  <Clock className="h-5 w-5 text-[color:var(--brand-amber)]" />
                  Fast service
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-600">
                Great for urgent printouts, photocopies, and quick design edits.
              </CardContent>
            </Card>

            <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                  <HeartHandshake className="h-5 w-5 text-[color:var(--brand-blue)]" />
                  Affordable pricing
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-600">
                Transparent, competitive rates for both small and bulk orders.
              </CardContent>
            </Card>

            <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                  <Globe2 className="h-5 w-5 text-[color:var(--brand-amber)]" />
                  Multilingual typing
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-600">
                Type settings in Tamil, English, Sinhala, and Arabic.
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/70 bg-white/60 p-6 shadow-sm backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <MapPin className="h-4 w-4 text-[color:var(--brand-blue)]" />
              Visit our shop
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Address
                </div>
                <div className="mt-1">
                  {BUSINESS.addressLines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Location Code
                </div>
                <div className="mt-1">{BUSINESS.locationCode}</div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Badge className="bg-[color:var(--brand-blue)] text-white">
                  Trusted locally
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-[color:var(--brand-amber-soft)] text-slate-900"
                >
                  Walk-in welcome
                </Badge>
              </div>

              <a
                href={directionsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[color:var(--brand-blue)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[color:var(--brand-blue-600)]"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 rounded-3xl bg-[color:var(--brand-blue)] px-6 py-10 text-white shadow-xl sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight">Our promise</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
          We focus on consistent quality, clear communication, and on-time
          delivery. Whether you need a single page printed or a bulk order,
          Smart Print is your trusted local printing partner.
        </p>
      </div>
    </main>
  );
}
